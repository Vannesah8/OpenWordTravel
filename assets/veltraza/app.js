const photos={"hero":"/assets/veltraza/photos/safari-sunset.webp","maraFeature":"/assets/veltraza/photos/savannah-giraffe.webp","mara":"/assets/veltraza/photos/safari-sunset.webp","diani":"/assets/veltraza/photos/diani.webp","bushbeach":"/assets/veltraza/photos/diani.webp","amboseli":"/assets/veltraza/photos/amboseli.webp","serengeti":"/assets/veltraza/photos/savannah-tree.webp","gorillas":"/assets/veltraza/photos/gorilla.webp","grand":"/assets/veltraza/photos/savannah-giraffe.webp","cape-town":"/assets/veltraza/photos/cape-town.webp","kruger":"/assets/veltraza/photos/kruger.webp","paris":"/assets/veltraza/photos/paris.webp","rome":"/assets/veltraza/photos/rome.webp","switzerland":"/assets/veltraza/photos/swiss.webp","barcelona":"/assets/veltraza/photos/barcelona.webp","greece":"/assets/veltraza/photos/greece.webp","dubai":"/assets/veltraza/photos/dubai.webp","bali":"/assets/veltraza/photos/bali.webp","maldives":"/assets/veltraza/photos/maldives.webp","japan":"/assets/veltraza/photos/japan.webp"};

(function(){
  const toggle=document.getElementById('mobileMenuToggle');
  const menu=document.getElementById('mobileNavigation');
  if(!toggle||!menu)return;
  function setOpen(open){menu.classList.toggle('open',open);toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Close navigation':'Open navigation');toggle.textContent=open?'×':'☰';}
  toggle.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();setOpen(!menu.classList.contains('open'));});
  menu.addEventListener('click',function(e){if(e.target.closest('a'))setOpen(false)});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')setOpen(false)});
  document.addEventListener('click',function(e){if(!menu.contains(e.target)&&!toggle.contains(e.target))setOpen(false)});
  window.addEventListener('resize',function(){if(window.innerWidth>820)setOpen(false)});
})();
const packages=[
{id:'mara',priceUSD:4950,name:'The Mara Signature Safari',country:'Kenya',style:'Luxury Safari',days:'6 days / 5 nights',subtitle:'Private wildlife encounters in Kenya’s iconic savannah.',tag:'SIGNATURE SAFARI',img:'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1100&q=85'},
{id:'bushbeach',priceUSD:5500,name:'Bush & Beach Indulgence',country:'Kenya',style:'Beach & Safari',days:'10 days / 9 nights',subtitle:'Magical game drives and barefoot luxury on the Indian Ocean.',tag:'SIGNATURE ESCAPE',img:'https://images.unsplash.com/photo-1534177616072-ef7dc120449d?auto=format&fit=crop&w=1100&q=85'},
{id:'amboseli',priceUSD:4100,name:'Elephants & Endless Horizons',country:'Kenya',style:'Luxury Safari',days:'7 days / 6 nights',subtitle:'Amboseli’s gentle giants, private conservancies and star-filled skies.',tag:'PRIVATE SAFARI',img:'https://images.unsplash.com/photo-1549366021-9f761d450615?auto=format&fit=crop&w=1100&q=85'},
{id:'serengeti',priceUSD:5450,name:'Serengeti Wilderness Retreat',country:'Tanzania',style:'Luxury Safari',days:'8 days / 7 nights',subtitle:'An immersive journey through the Serengeti and Ngorongoro.',tag:'ICONIC TANZANIA',img:'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=1100&q=85'},
{id:'gorillas',priceUSD:3950,name:'The Gorilla Encounter',country:'Uganda',style:'Gorilla Trekking',days:'6 days / 5 nights',subtitle:'A remarkable forest escape to the mountain gorillas of East Africa.',tag:'RARE ENCOUNTERS',img:'https://images.unsplash.com/photo-1523805009345-7448845a9e53?auto=format&fit=crop&w=1100&q=85'},
{id:'grand',priceUSD:9500,name:'The Grand East Africa Journey',country:'Multi-country',style:'Honeymoon',days:'14 days / 13 nights',subtitle:'A once-in-a-lifetime escape linking the region’s most iconic landscapes.',tag:'THE ULTIMATE ESCAPE',img:'https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1100&q=85'},
{"id": "cape-town",priceUSD:1950, "name": "Cape Town & Wine Country", "country": "South Africa", "style": "City Break", "days": "7 days / 6 nights", "subtitle": "Coastal splendour, acclaimed vineyards and privately guided city discovery.", "tag": "SOUTH AFRICA", "img": "https://images.unsplash.com/photo-1580060839134-75a5edca2e99?auto=format&fit=crop&w=1100&q=85"},
{"id": "kruger",priceUSD:3500, "name": "Kruger Luxury Safari", "country": "South Africa", "style": "Luxury Safari", "days": "6 days / 5 nights", "subtitle": "Intimate game drives, elegant lodges and South African wildlife.", "tag": "WILDLIFE ESCAPE", "img": "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=1100&q=85"},
{"id": "paris",priceUSD:3300, "name": "Paris in Style", "country": "Europe", "style": "City Break", "days": "5 days / 4 nights", "subtitle": "Romantic boulevards, landmark hotels, art and private cultural experiences.", "tag": "EUROPEAN ICON", "img": "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1100&q=85"},
{"id": "rome",priceUSD:5900, "name": "Rome & the Amalfi Coast", "country": "Europe", "style": "Cultural Escape", "days": "8 days / 7 nights", "subtitle": "Historic splendour, coastal elegance and Italian gastronomy.", "tag": "ITALIAN ESCAPE", "img": "https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=1100&q=85"},
{"id": "switzerland",priceUSD:5300, "name": "Swiss Alpine Retreat", "country": "Europe", "style": "Cultural Escape", "days": "7 days / 6 nights", "subtitle": "Alpine panoramas, beautiful lakes and remarkable mountain journeys.", "tag": "ALPINE LUXURY", "img": "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?auto=format&fit=crop&w=1100&q=85"},
{"id": "barcelona",priceUSD:4500, "name": "Barcelona Design Escape", "country": "Europe", "style": "City Break", "days": "5 days / 4 nights", "subtitle": "Gaudí architecture, seaside charm and Mediterranean culture.", "tag": "CITY ESCAPE", "img": "https://images.unsplash.com/photo-1557672172-298e090bd0f1?auto=format&fit=crop&w=1100&q=85"},
{"id": "greece",priceUSD:4900, "name": "Greek Island Elegance", "country": "Europe", "style": "Island Escape", "days": "8 days / 7 nights", "subtitle": "Whitewashed island retreats and exceptional Aegean scenery.", "tag": "MEDITERRANEAN", "img": "https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?auto=format&fit=crop&w=1100&q=85"},
{"id": "dubai",priceUSD:950, "name": "Dubai Luxury Stopover", "country": "Asia", "style": "City Break", "days": "5 days / 4 nights", "subtitle": "Skyline stays, desert dining and distinctive modern experiences.", "tag": "URBAN LUXURY", "img": "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1100&q=85"},
{"id": "bali",priceUSD:2500, "name": "Bali Private Retreat", "country": "Asia", "style": "Island Escape", "days": "9 days / 8 nights", "subtitle": "Tropical villas, cultural traditions and tranquil coastal hideaways.", "tag": "ISLAND RETREAT", "img": "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1100&q=85"},
{"id": "maldives",priceUSD:3500, "name": "Maldives Overwater Escape", "country": "Asia", "style": "Island Escape", "days": "6 days / 5 nights", "subtitle": "Turquoise lagoons, overwater villas and ocean serenity.", "tag": "HONEYMOON", "img": "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1100&q=85"},
{"id": "japan",priceUSD:5500, "name": "Japan: Tokyo to Kyoto", "country": "Asia", "style": "Cultural Escape", "days": "9 days / 8 nights", "subtitle": "Contemporary Tokyo, Kyoto heritage and unforgettable cuisine.", "tag": "FAR EAST", "img": "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1100&q=85"}
];
const grid=document.querySelector('#packageGrid'),modal=document.querySelector('#bookingModal');let filter='all',visiblePackages=3;
function render(){
 const chosen=packages.filter(p=>(filter==='all'||p.country===filter)&&(document.querySelector('#styleFilter').value==='all'||p.style===document.querySelector('#styleFilter').value));
 const shown=chosen.slice(0,visiblePackages);
 grid.classList.toggle('single',shown.length===1);
 grid.innerHTML=shown.map(p=>`<article class="package"><div class="package-photo"><img loading="lazy" decoding="async" width="1100" height="730" src="${photos[p.id]}" alt="Travel inspiration for ${p.name}"></div><div class="package-body"><span class="trip-meta">${p.country} · ${p.days}</span><h3>${p.name}</h3><p>${p.subtitle}</p><div class="package-footer"><span class="package-price">From $${p.priceUSD.toLocaleString('en-US')}<small>USD per adult sharing</small></span><button data-book="${p.name}">Request quote</button></div></div></article>`).join('');
 document.querySelector('#emptyState').hidden=chosen.length>0;
 document.querySelector('#journeyMore').hidden=chosen.length<=visiblePackages;
 document.querySelector('#journeyCount').textContent=`Showing ${shown.length} of ${chosen.length} journeys`;
 document.querySelectorAll('.pill').forEach(x=>{x.classList.toggle('active',x.dataset.filter===filter);x.setAttribute('aria-pressed',String(x.dataset.filter===filter))});
}
function openBook(name){let select=document.querySelector('#bookPackage');select.innerHTML=['Bespoke luxury journey','Private tailor-made safari','Custom worldwide itinerary','General travel enquiry','Honeymoon Packages','Corporate Travel','Cruise Holidays','Airport Transfers',...packages.map(p=>p.name)].map(n=>`<option>${n}</option>`).join('');select.value=[...select.options].some(o=>o.value===name)?name:'Bespoke luxury journey';document.querySelector('#bookNotes').value='';document.querySelector('#success').style.display='none';document.querySelector('#bookingForm').style.display='block';modal.classList.add('open');document.body.style.overflow='hidden';}
function closeBook(){modal.classList.remove('open');document.body.style.overflow=''}
document.addEventListener('click',e=>{let dest=e.target.closest('[data-destination]');if(dest){e.preventDefault();openBook('Bespoke luxury journey');document.querySelector('#bookNotes').value='Interested in: '+dest.dataset.destination;return;}let b=e.target.closest('[data-book]');if(b){e.preventDefault();openBook(b.dataset.book)}if(e.target===modal)closeBook();if(e.target.closest('.mobilelinks a')){document.querySelector('.mobilelinks').classList.remove('open');document.querySelector('.menu')?.setAttribute('aria-expanded','false')}});document.querySelector('#closeModal').onclick=closeBook;document.addEventListener('keydown',e=>{if(e.key==='Escape')closeBook()});
document.querySelectorAll('.pill').forEach(b=>b.onclick=()=>{filter=b.dataset.filter;visiblePackages=3;document.querySelectorAll('.pill').forEach(x=>x.classList.toggle('active',x===b));document.querySelector('#destinationFilter').value=filter==='Uganda'?'Uganda':filter==='all'?'all':filter;render()});
document.querySelector('#quickSearch').onsubmit=e=>{e.preventDefault();let d=document.querySelector('#destinationFilter').value;filter=d;visiblePackages=3;document.querySelectorAll('.pill').forEach(x=>x.classList.toggle('active',x.dataset.filter===filter));render();document.querySelector('#journeys').scrollIntoView({behavior:'smooth'});if(document.querySelector('#whenFilter').value||document.querySelector('#peopleFilter').value!=='2'){openBook('Bespoke luxury journey');let date=document.querySelector('#whenFilter').value;if(date){const dateField=document.querySelector('#bookDate');dateField.value=date+'-01'<dateField.min?dateField.min:date+'-01'};document.querySelector('#bookPeople').value=document.querySelector('#peopleFilter').value}};
let preparedEnquiry=null;
function saveEnquiry(){if(!preparedEnquiry)return;const blob=new Blob([preparedEnquiry.body],{type:'text/plain;charset=utf-8'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=`veltraza-enquiry-${preparedEnquiry.ref}.txt`;a.click();setTimeout(()=>URL.revokeObjectURL(url),1500)}
document.querySelector('#bookingForm').onsubmit=e=>{e.preventDefault();const f=id=>document.querySelector('#'+id).value.trim();const ref='VTZ-'+new Date().toISOString().slice(0,10).replaceAll('-','')+'-'+Math.random().toString(36).slice(2,7).toUpperCase();const lines=['VELTRAZA TOURS — TRAVEL ENQUIRY','Reference: '+ref,'',`Experience: ${f('bookPackage')}`,`Name: ${f('bookName')}`,`Email: ${f('bookEmail')}`,`Country: ${f('bookCountry')}`,`Preferred start date: ${f('bookDate')||'Flexible / to be discussed'}`,`Travellers: ${f('bookPeople')}`,`Notes: ${f('bookNotes')||'None'}`,'','This is a request for a personalised quotation, NOT a confirmed booking. No payment is required.'];const body=lines.join('\n');preparedEnquiry={ref,body};const subject=`Travel enquiry ${ref} — ${f('bookPackage')}`;const mailto='mailto:hello@openworldtravel.tours?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);const success=document.querySelector('#success');success.replaceChildren();const heading=document.createElement('div');heading.className='booking-code';heading.textContent=`Your enquiry reference: ${ref}`;const detail=document.createElement('p');detail.textContent='Your request is ready. Choose “Open email” to review and send it from your email app, or download a copy to share manually. You may also send online when available. An enquiry does not confirm a reservation.';const actions=document.createElement('div');actions.className='booking-actions';const email=document.createElement('a');email.href=mailto;email.textContent='OPEN EMAIL TO SEND';const download=document.createElement('button');download.type='button';download.textContent='DOWNLOAD ENQUIRY';download.onclick=saveEnquiry;actions.append(email,download);const note=document.createElement('p');note.className='statusline';note.textContent='Enquiries are addressed to hello@openworldtravel.tours. Delivery depends on your email application and mailbox availability.';success.append(heading,detail,actions,note);offerOnlineSend(success,ref,f);success.style.display='block';document.querySelector('#bookingForm').style.display='none'};
let onlineConfig=null;
fetch('/api/enquiry',{cache:'no-store'}).then(r=>r.ok?r.json():null).then(c=>{onlineConfig=c}).catch(()=>{});
function offerOnlineSend(success,ref,f){
  if(!onlineConfig?.enabled)return;
  const data={ref,name:f('bookName'),email:f('bookEmail'),experience:f('bookPackage'),country:f('bookCountry'),date:f('bookDate'),people:f('bookPeople'),notes:f('bookNotes')};
  const panel=document.createElement('div'),status=document.createElement('p'),trap=document.createElement('input'),submit=document.createElement('button');
  trap.type='text';trap.name='website';trap.tabIndex=-1;trap.autocomplete='off';trap.setAttribute('aria-hidden','true');trap.style.cssText='position:absolute;left:-10000px;width:1px;height:1px;';
  status.setAttribute('role','status');submit.type='button';submit.className='btn';submit.textContent='SEND ENQUIRY ONLINE';
  panel.append(status,trap,submit);success.prepend(panel);status.textContent='Send your enquiry directly or use the email option below.';
  submit.onclick=async()=>{submit.disabled=true;status.textContent='Sending your enquiry…';try{const r=await fetch('/api/enquiry',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...data,website:trap.value,t:onlineConfig.t,proof:onlineConfig.proof})});const result=await r.json();if(!r.ok||!result.received)throw Error(result.error||'Could not send.');status.textContent=result.acknowledgement?'Enquiry accepted for delivery. An acknowledgement email has also been requested.':'Enquiry accepted for delivery. Automatic acknowledgement is temporarily unavailable.';submit.textContent='ENQUIRY SENT';}catch(e){status.textContent=e.message||'Sending failed. Please try again.';submit.disabled=false;}};
}
document.querySelector('#journeyMore').addEventListener('click',()=>{visiblePackages+=3;render()});

document.querySelector('#bookDate').min=new Date(Date.now()-new Date().getTimezoneOffset()*60000).toISOString().split('T')[0];document.querySelector('#year').textContent=new Date().getFullYear();render();

// Daily USD-base rates; cross-conversion avoids a network request for each currency change.
const fxAmount=document.getElementById('fxAmount'),fxFrom=document.getElementById('fxFrom'),fxTo=document.getElementById('fxTo'),fxResult=document.getElementById('fxResult'),fxDetails=document.getElementById('fxDetails');
let fxData=null;
const fxFormat=(value,code)=>new Intl.NumberFormat('en-US',{style:'currency',currency:code,currencyDisplay:'code',maximumFractionDigits:2}).format(value);
function fxConvert(){const amount=Number(fxAmount.value),from=fxFrom.value,to=fxTo.value;if(!Number.isFinite(amount)||amount<=0||amount>1e9){fxResult.textContent='Enter an amount greater than zero.';return}if(from===to){fxResult.textContent=fxFormat(amount,to);return}if(!fxData){fxResult.textContent='Rates unavailable. Select the same currency or try refreshing.';return}const r=fxData.rates; if(!Number.isFinite(r[from])||!Number.isFinite(r[to])||r[from]<=0){fxResult.textContent='This currency pair is not currently available.';return}const value=amount/r[from]*r[to];fxResult.textContent=fxFormat(amount,from)+' ≈ '+fxFormat(value,to)}
async function fxLoad(){fxResult.textContent='Retrieving reference exchange rates…';try{const res=await fetch('https://open.er-api.com/v6/latest/USD',{cache:'default'});if(!res.ok)throw Error('Rate service unavailable');const data=await res.json();if(data.result!=='success'||data.base_code!=='USD'||!data.rates)throw Error('Invalid rates');fxData=data;const stamp=data.time_last_update_utc?new Date(data.time_last_update_utc):null;const display=stamp&&!isNaN(stamp.getTime())?stamp.toLocaleString('en-GB',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'}):'date not provided';fxDetails.innerHTML='Reference rate updated: '+display+' (UTC). Indicative only; your bank or card provider may charge fees. Displayed package prices are indicative and final quotations are confirmed separately. <a href="https://www.exchangerate-api.com" target="_blank" rel="noopener noreferrer">Rates by Exchange Rate API</a>. <button type="button" class="fx-refresh" id="fxRetry">Refresh rates</button>';document.getElementById('fxRetry').addEventListener('click',fxLoad);fxConvert()}catch(e){fxData=null;fxResult.textContent='Live rates are temporarily unavailable.';fxResult.classList.add('fx-error');fxDetails.textContent='Check your internet connection, then try again. No exchange rate has been estimated or invented.';const retry=document.createElement('button');retry.type='button';retry.className='fx-refresh';retry.textContent='Try again';retry.addEventListener('click',fxLoad);fxDetails.append(retry)}}
[fxAmount,fxFrom,fxTo].forEach(el=>el.addEventListener('input',()=>{fxResult.classList.remove('fx-error');fxConvert()}));document.getElementById('fxRetry').addEventListener('click',fxLoad);fxLoad();




// Compact, accessible controls preserve every feature without forcing it into the initial scroll.
const journeyDisclosure=document.getElementById('journeySearch');
const narrowScreen=window.matchMedia('(max-width: 820px)');
function syncJourneyDisclosure(){if(journeyDisclosure)journeyDisclosure.open=!narrowScreen.matches;}
syncJourneyDisclosure();
narrowScreen.addEventListener('change',syncJourneyDisclosure);
document.getElementById('quickSearch').addEventListener('submit',()=>{if(narrowScreen.matches)journeyDisclosure.open=false;});
const currencyDisclosure=document.getElementById('currencyDetails');
function openCurrency(){if(currencyDisclosure)currencyDisclosure.open=true;}
document.querySelectorAll('a[href="#currency"]').forEach(a=>a.addEventListener('click',openCurrency));
if(window.location.hash==='#currency')openCurrency();
window.addEventListener('hashchange',()=>{if(window.location.hash==='#currency')openCurrency();});

// Featured places are a single interactive atlas, with no autoplay or clutter.
(()=>{
 const tabs=[...document.querySelectorAll('.atlas-tab')];
 const panel=document.getElementById('atlas-panel'),image=document.getElementById('atlasImage');
 if(!tabs.length||!panel||!image)return;
 const featured={
  mara:{name:'Maasai Mara',country:'Kenya',desc:'Open plains, wildlife encounters and unforgettable safari experiences.',src:photos.maraFeature,alt:'A giraffe in the golden African savannah at sunset',position:'50% 49%',enquiry:'Maasai Mara'},
  diani:{name:'Diani & the coast',country:'Kenya',desc:'White sand, clear water and quiet escapes on the Indian Ocean.',src:photos.diani,alt:'White sand and blue water at Diani Beach',position:'50% 65%',enquiry:'Diani & the Coast'},
  paris:{name:'Paris',country:'France',desc:'Landmark architecture, art, neighbourhood cafés and city escapes.',src:photos.paris,alt:'The Eiffel Tower beside the Seine at dusk',position:'50% 48%',enquiry:'Paris'},
  bali:{name:'Bali',country:'Indonesia',desc:'Tropical stays, temple visits and time to slow down on the island.',src:photos.bali,alt:'A Balinese temple on a lake',position:'50% 48%',enquiry:'Bali'}
 };
 const name=document.getElementById('atlasTitle'),country=document.getElementById('atlasLocation'),desc=document.getElementById('atlasDescription'),plan=document.getElementById('atlasPlan');
 const media=matchMedia('(max-width:820px)');
 const setOrientation=()=>tabs[0].parentElement.setAttribute('aria-orientation',media.matches?'horizontal':'vertical');setOrientation();media.addEventListener('change',setOrientation);
 function select(tab,focus=false){
  const item=featured[tab.dataset.atlas];if(!item)return;
  for(const t of tabs){const selected=t===tab;t.setAttribute('aria-selected',String(selected));t.tabIndex=selected?0:-1;}
  panel.setAttribute('aria-labelledby',tab.id);
  image.src=item.src;image.alt=item.alt;image.style.objectPosition=item.position;
  name.textContent=item.name;country.textContent=item.country;desc.textContent=item.desc;plan.dataset.destination=item.enquiry;
  if(focus)tab.focus();
 }
 for(const tab of tabs){
  tab.addEventListener('click',()=>select(tab));
  tab.addEventListener('keydown',e=>{
   const index=tabs.indexOf(tab);let next;
   if(e.key==='Home')next=0;else if(e.key==='End')next=tabs.length-1;
   else if(e.key=== 'ArrowDown'||e.key==='ArrowRight')next=(index+1)%tabs.length;
   else if(e.key=== 'ArrowUp'||e.key==='ArrowLeft')next=(index-1+tabs.length)%tabs.length;
   else return;e.preventDefault();select(tabs[next],true);
  });
 }
})();
