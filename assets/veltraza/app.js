const photos={"hero":"/assets/veltraza/photos/safari-sunset.webp","maraFeature":"/assets/veltraza/photos/savannah-giraffe.webp","mara":"/assets/veltraza/photos/savannah-giraffe.webp","diani":"/assets/veltraza/photos/diani.webp","bushbeach":"/assets/veltraza/photos/diani.webp","amboseli":"/assets/veltraza/photos/amboseli.webp","serengeti":"/assets/veltraza/photos/savannah-tree.webp","gorillas":"/assets/veltraza/photos/gorilla.webp","grand":"/assets/veltraza/photos/savannah-giraffe.webp","cape-town":"/assets/veltraza/photos/cape-town.webp","kruger":"/assets/veltraza/photos/kruger.webp","paris":"/assets/veltraza/photos/paris.webp","rome":"/assets/veltraza/photos/rome.webp","switzerland":"/assets/veltraza/photos/swiss.webp","barcelona":"/assets/veltraza/photos/barcelona.webp","greece":"/assets/veltraza/photos/greece.webp","dubai":"/assets/veltraza/photos/dubai.webp","bali":"/assets/veltraza/photos/bali.webp","maldives":"/assets/veltraza/photos/maldives.webp","japan":"/assets/veltraza/photos/japan.webp"};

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
{id:'mara',priceUSD:4950,name:'The Mara Signature Safari',country:'Kenya',style:'Luxury Safari',days:'6 days / 5 nights',subtitle:'Private wildlife encounters in the Maasai Mara.',tag:'SIGNATURE SAFARI',img:'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1100&q=85'},
{id:'bushbeach',priceUSD:5500,name:'Bush & Beach Indulgence',country:'Kenya',style:'Beach & Safari',days:'10 days / 9 nights',subtitle:'Game drives in Kenya and time on the Indian Ocean coast.',tag:'SIGNATURE ESCAPE',img:'https://images.unsplash.com/photo-1534177616072-ef7dc120449d?auto=format&fit=crop&w=1100&q=85'},
{id:'amboseli',priceUSD:4100,name:'Elephants & Endless Horizons',country:'Kenya',style:'Luxury Safari',days:'7 days / 6 nights',subtitle:'Elephant watching, open plains and private conservancies in Amboseli.',tag:'PRIVATE SAFARI',img:'https://images.unsplash.com/photo-1549366021-9f761d450615?auto=format&fit=crop&w=1100&q=85'},
{id:'serengeti',priceUSD:5450,name:'Serengeti Wilderness Retreat',country:'Tanzania',style:'Luxury Safari',days:'8 days / 7 nights',subtitle:'Safari travel through the Serengeti and Ngorongoro.',tag:'ICONIC TANZANIA',img:'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=1100&q=85'},
{id:'gorillas',priceUSD:3950,name:'The Gorilla Encounter',country:'Uganda',style:'Gorilla Trekking',days:'6 days / 5 nights',subtitle:'Forest travel and mountain gorilla experiences in Uganda.',tag:'RARE ENCOUNTERS',img:'https://images.unsplash.com/photo-1523805009345-7448845a9e53?auto=format&fit=crop&w=1100&q=85'},
{id:'grand',priceUSD:9500,name:'The Grand East Africa Journey',country:'Multi-country',style:'Honeymoon',days:'14 days / 13 nights',subtitle:'A multi-country journey through East Africa.',tag:'THE ULTIMATE ESCAPE',img:'https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1100&q=85'},
{"id": "cape-town",priceUSD:1950, "name": "Cape Town & Wine Country", "country": "South Africa", "style": "City Break", "days": "7 days / 6 nights", "subtitle": "Cape Town’s coast, vineyards and privately guided city visits.", "tag": "SOUTH AFRICA", "img": "https://images.unsplash.com/photo-1580060839134-75a5edca2e99?auto=format&fit=crop&w=1100&q=85"},
{"id": "kruger",priceUSD:3500, "name": "Kruger Luxury Safari", "country": "South Africa", "style": "Luxury Safari", "days": "6 days / 5 nights", "subtitle": "Game drives, lodge stays and wildlife watching in Kruger.", "tag": "WILDLIFE ESCAPE", "img": "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=1100&q=85"},
{"id": "paris",priceUSD:3300, "name": "Paris in Style", "country": "Europe", "style": "City Break", "days": "5 days / 4 nights", "subtitle": "Parisian boulevards, landmark hotels, art and private cultural visits.", "tag": "EUROPEAN ICON", "img": "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1100&q=85"},
{"id": "rome",priceUSD:5900, "name": "Rome & the Amalfi Coast", "country": "Europe", "style": "Cultural Escape", "days": "8 days / 7 nights", "subtitle": "Historic Rome, the Amalfi Coast and Italian food.", "tag": "ITALIAN ESCAPE", "img": "https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=1100&q=85"},
{"id": "switzerland",priceUSD:5300, "name": "Swiss Alpine Retreat", "country": "Europe", "style": "Cultural Escape", "days": "7 days / 6 nights", "subtitle": "Alpine scenery, Swiss lakes and mountain journeys.", "tag": "ALPINE LUXURY", "img": "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?auto=format&fit=crop&w=1100&q=85"},
{"id": "barcelona",priceUSD:4500, "name": "Barcelona Design Escape", "country": "Europe", "style": "City Break", "days": "5 days / 4 nights", "subtitle": "Gaudí architecture, Barcelona’s coast and Mediterranean culture.", "tag": "CITY ESCAPE", "img": "https://images.unsplash.com/photo-1557672172-298e090bd0f1?auto=format&fit=crop&w=1100&q=85"},
{"id": "greece",priceUSD:4900, "name": "Greek Island Elegance", "country": "Europe", "style": "Island Escape", "days": "8 days / 7 nights", "subtitle": "Whitewashed island retreats and Aegean coastal scenery.", "tag": "MEDITERRANEAN", "img": "https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?auto=format&fit=crop&w=1100&q=85"},
{"id": "dubai",priceUSD:950, "name": "Dubai Luxury Stopover", "country": "Asia", "style": "City Break", "days": "5 days / 4 nights", "subtitle": "Dubai city stays, desert dining and modern architecture.", "tag": "URBAN LUXURY", "img": "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1100&q=85"},
{"id": "bali",priceUSD:2500, "name": "Bali Private Retreat", "country": "Asia", "style": "Island Escape", "days": "9 days / 8 nights", "subtitle": "Tropical villas, Balinese culture and time on the coast.", "tag": "ISLAND RETREAT", "img": "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1100&q=85"},
{"id": "maldives",priceUSD:3500, "name": "Maldives Overwater Escape", "country": "Asia", "style": "Island Escape", "days": "6 days / 5 nights", "subtitle": "Turquoise lagoons and overwater villas in the Maldives.", "tag": "HONEYMOON", "img": "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1100&q=85"},
{"id": "japan",priceUSD:5500, "name": "Japan: Tokyo to Kyoto", "country": "Asia", "style": "Cultural Escape", "days": "9 days / 8 nights", "subtitle": "Tokyo’s city life, Kyoto’s heritage and Japanese cuisine.", "tag": "FAR EAST", "img": "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1100&q=85"}
];
const grid=document.querySelector('#packageGrid'),modal=document.querySelector('#bookingModal'),regionSelect=document.querySelector('#journeyRegion');let filter='all',visiblePackages=3;
function render(){
 const chosen=packages.filter(p=>(filter==='all'||p.country===filter)&&(document.querySelector('#styleFilter').value==='all'||p.style===document.querySelector('#styleFilter').value));
 const shown=chosen.slice(0,visiblePackages);
 grid.classList.toggle('single',shown.length===1);
 grid.innerHTML=shown.map(p=>`<article class="package"><div class="package-photo"><img loading="lazy" decoding="async" width="1100" height="730" src="${photos[p.id]}" alt="Travel inspiration for ${p.name}"></div><div class="package-body"><span class="trip-meta">${p.country} · ${p.days}</span><h3>${p.name}</h3><p>${p.subtitle}</p><div class="package-footer"><span class="package-price">From $${p.priceUSD.toLocaleString('en-US')}<small>USD per adult sharing</small></span><button data-book="${p.name}">Request booking</button></div></div></article>`).join('');
 document.querySelector('#emptyState').hidden=chosen.length>0;
 document.querySelector('#journeyMore').hidden=chosen.length<=visiblePackages;
 document.querySelector('#journeyCount').textContent=`Showing ${shown.length} of ${chosen.length} journeys`;
 if(regionSelect)regionSelect.value=filter;
 document.querySelectorAll('.pill').forEach(x=>{x.classList.toggle('active',x.dataset.filter===filter);x.setAttribute('aria-pressed',String(x.dataset.filter===filter))});
}
function openBook(name){
 let select=document.querySelector('#bookPackage');if(bookingBusy)return;
 bookingTrigger=document.activeElement;bookingRef=null;
 bookingForm.reset();
 select.innerHTML=['Bespoke luxury journey','Private tailor-made safari','Custom worldwide itinerary','General travel enquiry','Honeymoon Packages','Corporate Travel','Cruise Holidays','Airport Transfers',...packages.map(p=>p.name)].map(n=>`<option>${n}</option>`).join('');
 select.value=[...select.options].some(o=>o.value===name)?name:'Bespoke luxury journey';
 document.querySelector('#bookingConfirmation').hidden=true;
 document.querySelector('#bookingIntro').hidden=false;bookingForm.hidden=false;bookingFallback.hidden=true;
 modal.querySelector('.modal').classList.remove('is-confirmed');modal.setAttribute('aria-labelledby','modalTitle');
 setBookingStatus();modal.classList.add('open');document.body.style.overflow='hidden';modal.querySelector('.modal').scrollTop=0;select.focus({preventScroll:true});
 if(demoPreview)setBookingStatus('Preview only. Try the sample confirmation below. No booking emails are sent.');
 else refreshConfig().then(c=>{if(!c?.enabled&&!bookingBusy&&modal.classList.contains('open')&&!bookingForm.hidden){setBookingStatus('Online booking is temporarily unavailable. You can still prepare a request and send it by email.',true)}});
}
function closeBook(){if(bookingBusy)return;modal.classList.remove('open');document.body.style.overflow='';if(bookingTrigger?.isConnected)bookingTrigger.focus({preventScroll:true})}
document.addEventListener('click',e=>{let dest=e.target.closest('[data-destination]');if(dest){e.preventDefault();openBook('Bespoke luxury journey');document.querySelector('#bookNotes').value='Interested in: '+dest.dataset.destination;return;}let b=e.target.closest('[data-book]');if(b){e.preventDefault();openBook(b.dataset.book)}if(e.target===modal)closeBook();if(e.target.closest('.mobilelinks a')){document.querySelector('.mobilelinks').classList.remove('open');document.querySelector('.menu')?.setAttribute('aria-expanded','false')}});document.querySelector('#closeModal').onclick=closeBook;document.addEventListener('keydown',e=>{if(e.key==='Escape')closeBook();if(e.key==='Tab'&&modal.classList.contains('open')){const focusable=[...modal.querySelectorAll('button:not(:disabled),a[href],input:not([tabindex="-1"]),select,textarea')].filter(el=>el.getClientRects().length);if(!focusable.length)return;const first=focusable[0],last=focusable[focusable.length-1];if(e.shiftKey&&(document.activeElement===first||document.activeElement===document.getElementById('confirmationTitle'))){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}}});
function changeJourneyRegion(value){filter=value;visiblePackages=3;document.querySelector('#destinationFilter').value=filter;render()}
document.querySelectorAll('.pill').forEach(b=>b.onclick=()=>changeJourneyRegion(b.dataset.filter));
regionSelect?.addEventListener('change',()=>changeJourneyRegion(regionSelect.value));
document.querySelector('#quickSearch').onsubmit=e=>{e.preventDefault();let d=document.querySelector('#destinationFilter').value;filter=d;visiblePackages=3;document.querySelectorAll('.pill').forEach(x=>x.classList.toggle('active',x.dataset.filter===filter));render();document.querySelector('#journeys').scrollIntoView({behavior:'smooth'});if(document.querySelector('#whenFilter').value||document.querySelector('#peopleFilter').value!=='2'){openBook('Bespoke luxury journey');let date=document.querySelector('#whenFilter').value;if(date){const dateField=document.querySelector('#bookDate');dateField.value=date+'-01'<dateField.min?dateField.min:date+'-01'};document.querySelector('#bookPeople').value=document.querySelector('#peopleFilter').value}};
const bookingForm=document.querySelector('#bookingForm'),bookingStatus=document.querySelector('#bookingStatus'),bookingSubmit=document.querySelector('#bookingSubmit'),bookingFallback=document.querySelector('#bookingFallback'),bookingDemo=document.querySelector('#bookingDemo'),bookingEmailFallback=document.querySelector('#bookingEmailFallback');
const businessEmail='hello@veltraza.tours';
const demoPreview=location.hostname.endsWith('.vercel.app')&&!['openwordtravel.vercel.app'].includes(location.hostname);
let bookingBusy=false,bookingRef=null,bookingTrigger=null,onlineConfig=null,configFetchedAt=0,configPromise=null;
function bookingValues(){const f=id=>document.getElementById(id).value.trim();return {name:f('bookName'),email:f('bookEmail'),experience:f('bookPackage'),country:f('bookCountry'),date:f('bookDate'),people:f('bookPeople'),notes:f('bookNotes'),website:f('bookWebsite')}}
function makeReference(){const bits=crypto.getRandomValues(new Uint8Array(5));return 'VTZ-'+new Date().toISOString().slice(0,10).replaceAll('-','')+'-'+Array.from(bits,v=>'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'[v%36]).join('')}
function setBookingStatus(message='',error=false){bookingStatus.hidden=!message;bookingStatus.classList.toggle('is-error',error);bookingStatus.textContent=message}
function fallback(d){const lines=['VELTRAZA TOURS – BOOKING REQUEST','Reference: '+bookingRef,'Experience: '+d.experience,'Name: '+d.name,'Email: '+d.email,'Country: '+d.country,'Preferred date: '+(d.date||'Flexible'),'Travellers: '+d.people,'Notes: '+(d.notes||'None'),'','Availability and final pricing are subject to confirmation.'];bookingEmailFallback.href='mailto:'+businessEmail+'?subject='+encodeURIComponent('Booking request '+bookingRef)+'&body='+encodeURIComponent(lines.join('\n'));bookingFallback.hidden=false}
function refreshConfig(force=false){
 if(configPromise)return configPromise;
 if(!force&&onlineConfig&&Date.now()-configFetchedAt<30*60*1000)return Promise.resolve(onlineConfig);
 configPromise=fetch('/api/enquiry',{cache:'no-store',signal:AbortSignal.timeout(10000)}).then(r=>r.ok?r.json():null).catch(()=>null).then(c=>{onlineConfig=c;configFetchedAt=Date.now();return c}).finally(()=>{configPromise=null});
 return configPromise
}
function showConfirmation(d,result,demo=false){
 const section=document.querySelector('#bookingConfirmation'),dialog=modal.querySelector('.modal');
 document.querySelector('#bookingIntro').hidden=true;bookingForm.hidden=true;
 document.querySelector('#confirmationMode').hidden=!demo;
 document.querySelector('#confirmationTitle').textContent='Booking request received.';
 document.querySelector('#confirmationDetail').textContent=demo?'This is a sample of what your customers will see. No request was submitted.':result.acknowledgement?'Your request has been sent to our travel team. A receipt has also been sent to your email address.':'Your request has been sent to our travel team. The automatic email receipt is temporarily unavailable.';
 document.querySelector('#confirmationRef').textContent=result.ref;
 document.querySelector('#confirmationJourney').textContent=d.experience;
 document.querySelector('#confirmationTravellers').textContent=d.people+' '+(d.people==='1'?'traveller':'travellers')+(d.date?' · '+d.date:'');
 modal.setAttribute('aria-labelledby','confirmationTitle');
 dialog.classList.add('is-confirmed');section.hidden=false;dialog.scrollTop=0;document.querySelector('#confirmationTitle').focus({preventScroll:true});
}
bookingDemo.hidden=!demoPreview;
bookingDemo.addEventListener('click',()=>showConfirmation({experience:'The Mara Signature Safari',people:'2',date:''},{ref:'VTZ-DEMO',acknowledgement:false},true));
document.querySelector('#confirmationDone').addEventListener('click',closeBook);
bookingForm.onsubmit=async e=>{
 e.preventDefault();if(bookingBusy)return;
 const d=bookingValues();
 if(demoPreview){setBookingStatus('This preview does not send bookings. Use the sample confirmation to see the customer experience.',true);return}
 bookingRef??=makeReference();
 bookingBusy=true;bookingSubmit.disabled=true;bookingSubmit.textContent='Sending request…';bookingFallback.hidden=true;setBookingStatus('Sending your booking request securely.');
 try{
  let config=await refreshConfig();
  if(!config?.enabled){config=await refreshConfig(true);if(!config?.enabled)throw Error('Online booking is temporarily unavailable. Your details are still here.')}
  // Tokens are minted by the API and must be at least two seconds old.
  const age=Date.now()-config.t;
  if(age<2100)await new Promise(resolve=>setTimeout(resolve,2100-Math.max(0,age)));
  const r=await fetch('/api/enquiry',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...d,ref:bookingRef,t:config.t,proof:config.proof}),signal:AbortSignal.timeout(45000)});
  const result=await r.json();
  if(!r.ok||!result.received){if(r.status===400)onlineConfig=null;throw Error(result.error||'We could not submit your request.')}
  showConfirmation(d,result);bookingRef=null;bookingForm.reset();
 }catch(e){setBookingStatus(e.name==='TimeoutError'?'The connection timed out. We could not confirm receipt. Contact us with your reference before resubmitting.':(e.message||'We could not confirm receipt. Please try again.'),true);fallback(d)}
 finally{bookingBusy=false;bookingSubmit.disabled=false;bookingSubmit.textContent='Send booking request'}
};
refreshConfig();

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


