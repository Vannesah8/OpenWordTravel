const crypto = require('node:crypto');
const nodemailer = require('nodemailer');
const inbox = 'hello@veltraza.tours';
const productionHosts = ['veltraza.tours','www.veltraza.tours','openworldtravel.tours','www.openworldtravel.tours'];
const productionRequest = req => process.env.VERCEL_ENV !== 'preview' && productionHosts.includes(String(req.headers.host||'').toLowerCase().split(':')[0]);
const configured = () => !!(process.env.SMTP_HOST && process.env.SMTP_USER === inbox && process.env.SMTP_PASSWORD && ['465','587'].includes(process.env.SMTP_PORT || '465'));
const attempts = new Map();
const sign = t => crypto.createHmac('sha256',process.env.SMTP_PASSWORD).update(String(t)).digest('hex');
const allowed = (key,limit) => {
  const now=Date.now();
  for(const [k,v] of attempts) if(v.until<=now) attempts.delete(k);
  const v=attempts.get(key);
  if(v){if(v.count>=limit)return false;v.count++;return true;}
  if(attempts.size>=5000)return false;
  attempts.set(key,{count:1,until:now+600000});return true;
};
module.exports = async (req,res) => {
  res.setHeader('Cache-Control','no-store');
  if(req.method==='GET') {const t=Date.now();return res.status(200).json(configured()&&productionRequest(req)?{enabled:true,t,proof:sign(t)}:{enabled:false});}
  if(req.method!=='POST') return res.status(405).json({error:'Method not allowed'});
  if(!productionRequest(req)) return res.status(403).json({error:'Online booking is only available on the published website.'});
  if(!configured()) return res.status(503).json({error:'Online sending is not configured yet.'});
  try {
    if(!productionHosts.map(host=>'https://'+host).includes(req.headers.origin)) return res.status(403).json({error:'Invalid request origin.'});
    const ip=String(req.headers['x-vercel-forwarded-for']||req.socket?.remoteAddress||'unknown').split(',')[0].trim();
    if(!allowed('ip:'+ip,8))return res.status(429).json({error:'Too many attempts. Please try again later.'});
    let b;try{b=typeof req.body==='string'?JSON.parse(req.body):req.body;}catch{return res.status(400).json({error:'Invalid booking request.'});}
    if(!b||typeof b!=='object'||JSON.stringify(b).length>16000) return res.status(400).json({error:'Invalid enquiry.'});
    const fields={name:100,email:254,experience:150,country:100,date:30,people:3,notes:2000};
    const v={};
    for(const [k,max] of Object.entries(fields)){if(typeof b[k]!=='string'||b[k].length>max)return res.status(400).json({error:'Invalid enquiry fields.'});v[k]=b[k].trim();}
    if(!v.name||!v.experience||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)||!/^\d+$/.test(v.people)||+v.people<1||+v.people>30||!/^(?:OWT|VTZ)-[0-9]{8}-[A-Z0-9]{5}$/.test(b.ref||''))return res.status(400).json({error:'Please check your enquiry details.'});
    if(b.website!==''||!Number.isSafeInteger(b.t)||Date.now()-b.t<2000||Date.now()-b.t>3600000||typeof b.proof!=='string'||!/^[a-f0-9]{64}$/.test(b.proof)||!crypto.timingSafeEqual(Buffer.from(b.proof,'hex'),Buffer.from(sign(b.t),'hex')))return res.status(400).json({error:'Please refresh the page and try again.'});
    if(!allowed('email:'+v.email.toLowerCase(),2)||!allowed('global',40))return res.status(429).json({error:'Too many enquiries. Please email us directly.'});
    const ref=b.ref;
    const sender={name:'VELTRAZA TOURS',address:process.env.SMTP_USER};
    const esc=s=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
    const details=Object.entries(v).map(([k,val])=>k+': '+(val||'Not specified')).join('\n');
    const port=Number(process.env.SMTP_PORT||465);
    const transport=nodemailer.createTransport({host:process.env.SMTP_HOST,port,secure:port===465,requireTLS:port===587,auth:{user:process.env.SMTP_USER,pass:process.env.SMTP_PASSWORD},connectionTimeout:8000,greetingTimeout:8000,socketTimeout:12000});
    const send=async(payload,key)=>{const {reply_to,...mail}=payload;const r=await transport.sendMail({from:sender,...mail,replyTo:reply_to,messageId:'<'+key+'@veltraza.tours>'});return r.accepted.length>0;};
    const id=crypto.createHash('sha256').update(ref+v.email).digest('hex');
    const accepted=await send({to:[inbox],reply_to:v.email,subject:'New booking request '+ref,text:details+'\nReference: '+ref},id+'-office');
    if(!accepted)return res.status(502).json({error:'The enquiry could not be sent. Please retry or email us directly.'});
    let ack=false;
    const signatureText='Kind regards,\nTravel & Reservations\nVELTRAZA TOURS\nOne World. Countless Experiences.\nhello@veltraza.tours';
    const signatureHtml='<p style="margin:24px 0 12px">Kind regards,</p><div style="border-left:3px solid #b89856;padding-left:12px"><strong style="font-size:16px;color:#071d35">VELTRAZA TOURS</strong><br><span style="font-size:13px;color:#35566b">Travel &amp; Reservations</span><br><span style="font-size:12px;color:#526478">One World. Countless Experiences.</span><br><a href="mailto:hello@veltraza.tours" style="font-size:13px;color:#071d35">hello@veltraza.tours</a></div>';
    try{ack=await send({to:[v.email],reply_to:inbox,subject:'VELTRAZA TOURS | Booking request received | '+ref,text:'Dear '+v.name+',\n\nThank you for your booking request for '+v.experience+'.\n\nReference: '+ref+'\n\nOur team will confirm availability and final pricing. Your reservation remains pending.\n\n'+signatureText,html:'<div style="font-family:Arial,sans-serif;color:#071d35;font-size:15px;line-height:1.6"><p>Dear '+esc(v.name)+',</p><p>Thank you for your booking request for '+esc(v.experience)+'.</p><p><strong>Reference: '+esc(ref)+'</strong></p><p>Our team will confirm availability and final pricing. Your reservation remains pending.</p>'+signatureHtml+'</div>'},id+'-customer');}catch{console.warn('Booking acknowledgement delivery failed');}
    return res.status(200).json({received:true,acknowledgement:ack,ref});
  }catch{console.warn('Booking request processing failed');return res.status(503).json({error:'Online sending is temporarily unavailable. Please retry or contact us directly.'});}
};

