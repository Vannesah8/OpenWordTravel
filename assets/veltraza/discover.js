/* VELTRAZA interactive globe: GPU-rendered sphere, country boundaries, local package catalogue. */
(()=>{
 const root=document.getElementById('discoverGlobe'); if(!root)return;
 const $=id=>document.getElementById(id),canvas=$('discoverCanvas'),markers=$('discoverMarkers'),countrySelect=$('discoverCountrySelect');
 const countries=window.VEL_COUNTRIES.slice();
 if(!countries.some(x=>x.id==='MDV'))countries.push({id:'MDV',n:'Maldives',c:[73.5,4.2],p:[]});
 const catalog={
  KEN:{center:[37.8,.2],zoom:7.4,photo:'savannah-giraffe',places:[
   ['Maasai Mara',35.1,-1.4,'mara','savannah-giraffe'],
   ['Amboseli',37.25,-2.65,'amboseli','amboseli'],
   ['Diani Beach',39.57,-4.3,'bushbeach','diani'],
   ['Lake Nakuru',36.09,-.36,null,null],
   ['Nairobi National Park',36.87,-1.35,null,null],
   ['Tsavo',38.75,-2.8,null,null]
  ]},
  TZA:{center:[34.8,-6.4],zoom:4.7,photo:'savannah-tree',places:[['Serengeti',34.8,-2.33,'serengeti','savannah-tree'],['Ngorongoro',35.5,-3.2,'serengeti','savannah-tree'],['Zanzibar',39.2,-6.15,null,null],['Mount Kilimanjaro',37.35,-3.07,null,null]]},
  UGA:{center:[32.3,1.1],zoom:7,photo:'gorilla',places:[['Bwindi',29.7,-1.05,'gorillas','gorilla'],['Queen Elizabeth National Park',30.0,-.2,null,null],['Murchison Falls',31.8,2.28,null,null]]},
  RWA:{center:[29.9,-1.95],zoom:17,photo:'gorilla',places:[['Volcanoes National Park',29.5,-1.47,null,null],['Akagera National Park',30.73,-1.6,null,null]]},
  ZAF:{center:[25.0,-29.0],zoom:3.6,photo:'cape-town',places:[['Cape Town',18.42,-33.9,'cape-town','cape-town'],['Kruger National Park',31.5,-24.0,'kruger','kruger'],['Winelands',18.85,-33.94,'cape-town','cape-town']]},
  FRA:{center:[2.5,46.5],zoom:6.7,photo:'paris',places:[['Paris',2.35,48.86,'paris','paris'],['Versailles',2.13,48.81,null,null],['French Riviera',7.27,43.7,null,null]]},
  ITA:{center:[12.5,42],zoom:5.1,photo:'rome',places:[['Rome',12.5,41.9,'rome','rome'],['Amalfi Coast',14.6,40.63,'rome','rome'],['Venice',12.3,45.4,null,null]]},
  CHE:{center:[8.2,46.8],zoom:15,photo:'swiss',places:[['Swiss Alps',7.9,46.5,'switzerland','swiss'],['Lucerne',8.31,47.05,null,null]]},
  ESP:{center:[-3.7,40.0],zoom:5.8,photo:'barcelona',places:[['Barcelona',2.17,41.38,'barcelona','barcelona'],['Madrid',-3.7,40.42,null,null]]},
  GRC:{center:[23,39],zoom:6,photo:'greece',places:[['Santorini',25.45,36.4,'greece','greece'],['Athens',23.73,37.98,'greece','greece']]},
  ARE:{center:[54.7,24.2],zoom:13,photo:'dubai',places:[['Dubai',55.27,25.2,'dubai','dubai'],['Abu Dhabi',54.37,24.45,null,null]]},
  IDN:{center:[116,-2],zoom:2.5,photo:'bali',places:[['Bali',115.2,-8.4,'bali','bali'],['Jakarta',106.85,-6.2,null,null],['Komodo',119.5,-8.5,null,null]]},
  MDV:{center:[73.5,4.2],zoom:12,photo:'maldives',places:[['Maldives island resorts',73.5,4.2,'maldives','maldives']]},
  JPN:{center:[137.8,36.4],zoom:4.3,photo:'japan',places:[['Tokyo',139.7,35.7,'japan','japan'],['Kyoto',135.77,35.01,'japan','japan'],['Mount Fuji',138.73,35.36,null,null]]}
 };
 const countryById=Object.fromEntries(countries.map(c=>[c.id,c]));
 const packageById=Object.fromEntries(packages.map(p=>[p.id,p]));
 const priceText=p=>'From $'+p.priceUSD.toLocaleString('en-US');
 [...countries].sort((a,b)=>a.n.localeCompare(b.n)).forEach(c=>{let o=document.createElement('option');o.value=c.id;o.textContent=c.n;countrySelect.append(o)});
 let selectedCountry=null,selectedPlace=-1,clon=35,clat=8,zoom=1,raf=0,W=0,H=0,drag=null,markerList=[];
 let sceneVisible=false,userPaused=false,transitioning=false,idleUntil=performance.now()+1100,spinRaf=0,lastSpin=0,textureReady=false;
 const motionPreference=matchMedia('(prefers-reduced-motion: reduce)'),spinButton=$('globeSpin'),satellite=new Image();
 // NASA Blue Marble composite, sourced from the three-globe example; not a real-time imagery feed.
 satellite.decoding='async';
 const rad=Math.PI/180,PI=Math.PI,TAU=2*PI,tex=document.createElement('canvas');tex.width=2048;tex.height=1024;const tctx=tex.getContext('2d');
 function plotPolygon(poly){for(const ring of poly){for(let i=0;i<ring.length;i++){let [lon,lat]=ring[i],x=(lon+180)/360*tex.width,y=(90-lat)/180*tex.height;if(i===0)tctx.moveTo(x,y);else tctx.lineTo(x,y)}tctx.closePath()}}
 function drawTexture(){
  tctx.clearRect(0,0,tex.width,tex.height);tctx.fillStyle='#102b40';tctx.fillRect(0,0,tex.width,tex.height);
  if(textureReady)tctx.drawImage(satellite,0,0,tex.width,tex.height);
  for(const c of countries){if(c.id===selectedCountry)continue;tctx.beginPath();c.p.forEach(plotPolygon);if(!textureReady){tctx.fillStyle=catalog[c.id]?'#3d6970':'#2a4e5d';tctx.fill('evenodd')}tctx.lineWidth=textureReady?.8:.9;tctx.strokeStyle=textureReady?'rgba(218,228,222,.28)':'#78959a';tctx.stroke()}
  if(selectedCountry){const c=countryById[selectedCountry];tctx.save();tctx.beginPath();c.p.forEach(plotPolygon);tctx.fillStyle=textureReady?'rgba(235,189,78,.22)':'#927746';tctx.shadowColor='#f6ca7d';tctx.shadowBlur=8;tctx.fill('evenodd');tctx.strokeStyle='#eac986';tctx.lineWidth=1.8;tctx.stroke();tctx.restore()}
  refreshTexture();
 }
 // The globe is rendered as a lit 3D sphere. The fragment shader casts each pixel into sphere space,
 // rotates the surface by longitude/latitude, and samples a locally generated geographic texture.
 let gl=null,program=null,uniforms=null,glTex=null,ctx2=null;
 try{
  gl=canvas.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:false});
  if(gl){
   const shader=(type,source)=>{let s=gl.createShader(type);gl.shaderSource(s,source);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(s));return s};
   const vs=shader(gl.VERTEX_SHADER,'attribute vec2 a_pos;void main(){gl_Position=vec4(a_pos,0.,1.);}');
   const fs=shader(gl.FRAGMENT_SHADER,`precision highp float;
    uniform vec2 u_size;uniform vec2 u_center;uniform float u_zoom;uniform sampler2D u_map;
    const float PI=3.14159265359;void main(){
    vec2 pos=(gl_FragCoord.xy-u_size*.5)/(min(u_size.x,u_size.y)*.447*u_zoom);float r=length(pos);
    if(r>1.){float halo=exp(-max(0.,r-1.)*38.)*.27;gl_FragColor=vec4(.24,.59,.94,halo);return;}
    float z=sqrt(max(0.,1.-dot(pos,pos)));float a=u_center.y;
    float latitude=asin(clamp(pos.y*cos(a)+z*sin(a),-1.,1.));
    float longitude=atan(pos.x,z*cos(a)-pos.y*sin(a))+u_center.x;
    vec2 uv=vec2(fract(longitude/(2.*PI)+.5),.5-latitude/PI);
    vec3 col=texture2D(u_map,uv).rgb;
    float light=.54+.52*clamp(dot(vec3(pos,z),normalize(vec3(-.52,.65,.86))),0.,1.);
    vec3 c=col*light;
    float rim=pow(1.-z,3.0);c=mix(c,vec3(.20,.48,.85),rim*.66);
    float edge=1.-smoothstep(.994,1.,r);gl_FragColor=vec4(c,edge);
   }`);
   program=gl.createProgram();gl.attachShader(program,vs);gl.attachShader(program,fs);gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
   gl.useProgram(program);let b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);let a=gl.getAttribLocation(program,'a_pos');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
   uniforms={size:gl.getUniformLocation(program,'u_size'),center:gl.getUniformLocation(program,'u_center'),zoom:gl.getUniformLocation(program,'u_zoom')};glTex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,glTex);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.REPEAT);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
  }
 }catch(e){console.warn('Globe GPU unavailable',e.message);gl=null}
 if(!gl){
  // Use a fresh canvas if a WebGL context was created before shader setup failed.
  const replacement=canvas.cloneNode();canvas.replaceWith(replacement);ctx2=replacement.getContext('2d'); 
 }
 const surface=ctx2?ctx2.canvas:canvas;
 const textureWidth=gl&&gl.getParameter(gl.MAX_TEXTURE_SIZE)>=4096?4096:2048;tex.width=textureWidth;tex.height=textureWidth/2;
 const regional=document.createElement('canvas');regional.className='discover-regional';regional.setAttribute('aria-hidden','true');surface.after(regional);const rctx=regional.getContext('2d');
 let texPixels;
 function refreshTexture(){if(gl){gl.bindTexture(gl.TEXTURE_2D,glTex);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,tex)}else texPixels=tctx.getImageData(0,0,tex.width,tex.height).data}
 function radius(){return Math.min(W,H)*.447*zoom}
 function project(lon,lat){let a=clat*rad,x=(lon-clon)*rad,y=lat*rad,s=Math.sin(y),c=Math.cos(y);let z=Math.sin(a)*s+Math.cos(a)*c*Math.cos(x);let R=radius();return {x:W/2+R*c*Math.sin(x),y:H/2-R*(Math.cos(a)*s-Math.sin(a)*c*Math.cos(x)),z}}
 function inverse(x,y){let R=radius(),xx=(x-W/2)/R,yy=(H/2-y)/R,rr=xx*xx+yy*yy;if(rr>1)return null;let z=Math.sqrt(1-rr),a=clat*rad,lat=Math.asin(Math.max(-1,Math.min(1,yy*Math.cos(a)+z*Math.sin(a))));let lon=Math.atan2(xx,z*Math.cos(a)-yy*Math.sin(a))/rad+clon;return [((lon+540)%360)-180,lat/rad]}
 function drawFallback(){
  if(!texPixels||!W)return;const size=surface.width, h=surface.height, data=ctx2.createImageData(size,h),out=data.data,R=Math.min(size,h)*.447*zoom,ca=Math.cos(clat*rad),sa=Math.sin(clat*rad),delta=clon*rad;
  for(let y=0;y<h;y++){let py=(h*.5-y)/R;for(let x=0;x<size;x++){let px=(x-size*.5)/R,rr=px*px+py*py;if(rr>1)continue;let z=Math.sqrt(1-rr),lat=Math.asin(Math.max(-1,Math.min(1,py*ca+z*sa))),lon=Math.atan2(px,z*ca-py*sa)+delta,tu=(((lon/TAU+.5)%1+1)%1*tex.width)|0,tv=Math.max(0,Math.min(tex.height-1,((.5-lat/PI)*tex.height)|0)),i=(tv*tex.width+tu)*4,j=(y*size+x)*4;let light=.54+.52*Math.max(0,(-.38*px+.55*py+.74*z));out[j]=texPixels[i]*light;out[j+1]=texPixels[i+1]*light;out[j+2]=texPixels[i+2]*light;out[j+3]=255}}
  ctx2.putImageData(data,0,0)
 }
 function drawRegional(){
  const isRegional=zoom>2.25;regional.hidden=!isRegional;if(!isRegional)return;
  let d=regional.width/W;
  rctx.setTransform(d,0,0,d,0,0);rctx.clearRect(0,0,W,H);
  if(!textureReady){rctx.fillStyle='#112e40';rctx.fillRect(0,0,W,H)}
  function polygon(c){rctx.beginPath();for(const poly of c.p){for(const ring of poly){let pen=false,vis=ring.some(q=>project(...q).z>.1);if(!vis)continue;for(const q of ring){let v=project(...q);if(!pen){rctx.moveTo(v.x,v.y);pen=true}else rctx.lineTo(v.x,v.y)}rctx.closePath()}}}
  for(const c of countries){if(c.id===selectedCountry)continue;polygon(c);if(!textureReady){rctx.fillStyle=catalog[c.id]?'#315561':'#234554';rctx.fill('evenodd')}rctx.strokeStyle=textureReady?'rgba(227,234,226,.44)':'#577580';rctx.lineWidth=.8;rctx.stroke()}
  if(selectedCountry){polygon(countryById[selectedCountry]);rctx.save();rctx.shadowColor='#f1c77e';rctx.shadowBlur=12;rctx.fillStyle=textureReady?'rgba(235,190,83,.22)':'#695e3d';rctx.fill('evenodd');rctx.shadowBlur=7;rctx.strokeStyle='#f2d19a';rctx.lineWidth=1.8;rctx.stroke();rctx.restore()}
  let gradient=rctx.createRadialGradient(W*.5,H*.5,W*.20,W*.5,H*.5,W*.73);gradient.addColorStop(0,'rgba(6,26,43,0)');gradient.addColorStop(1,'rgba(6,26,43,.58)');rctx.fillStyle=gradient;rctx.fillRect(0,0,W,H);
 }
 function draw(){
  if(!W)return;
  if(gl){gl.viewport(0,0,surface.width,surface.height);gl.uniform2f(uniforms.size,surface.width,surface.height);gl.uniform2f(uniforms.center,clon*rad,clat*rad);gl.uniform1f(uniforms.zoom,zoom);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}else drawFallback();
  drawRegional();updateMarkers();
 }
 function resize(){let rect=surface.getBoundingClientRect();W=rect.width;H=rect.height;if(!W||!H)return;let d=gl?Math.min(2,devicePixelRatio||1):1;surface.width=Math.round(W*d);surface.height=Math.round(H*d);regional.width=Math.round(W*Math.min(2,devicePixelRatio||1));regional.height=Math.round(H*Math.min(2,devicePixelRatio||1));draw()}
 function contains(lon,lat,ring){let hit=false;for(let i=0,j=ring.length-1;i<ring.length;j=i++){let [x,y]=ring[i],[u,v]=ring[j];if((y>lat)!=(v>lat)&&lon<(u-x)*(lat-y)/(v-y)+x)hit=!hit}return hit}
 function findCountry(lon,lat){return countries.find(c=>c.p.some(poly=>contains(lon,lat,poly[0])&&!poly.slice(1).some(r=>contains(lon,lat,r))))}
 function interruptIdle(delay=2500){idleUntil=performance.now()+delay;lastSpin=0}
 function updateSpinButton(){spinButton.hidden=!!selectedCountry;spinButton.textContent=userPaused||(motionPreference.matches&&!explicitMotion)?'Resume rotation':'Pause rotation';spinButton.setAttribute('aria-pressed',String(userPaused||(motionPreference.matches&&!explicitMotion)))}
 let explicitMotion=false;
 function rotationAllowed(t){return sceneVisible&&!document.hidden&&!selectedCountry&&!drag&&!transitioning&&!userPaused&&(!motionPreference.matches||explicitMotion)&&!markers.matches(':focus-within')&&t>=idleUntil}
 function spin(t){
  spinRaf=0;
  if(!sceneVisible||document.hidden)return;
  if(rotationAllowed(t)){
   if(!lastSpin){lastSpin=t;root.dataset.rotation='moving'}
   let dt=t-lastSpin;
   if(dt>=(gl?15:65)){clon=((clon+Math.min(dt,110)*.0036+540)%360)-180;lastSpin=t;draw()}
  }else{lastSpin=0;root.dataset.rotation='paused'}
  spinRaf=requestAnimationFrame(spin);
 }
 function scheduleSpin(){if(!spinRaf&&sceneVisible&&!document.hidden)spinRaf=requestAnimationFrame(spin)}
 spinButton.addEventListener('click',()=>{if(motionPreference.matches&&!explicitMotion){explicitMotion=true;userPaused=false}else userPaused=!userPaused;interruptIdle(userPaused?0:350);updateSpinButton();scheduleSpin()});
 motionPreference.addEventListener('change',()=>{explicitMotion=false;updateSpinButton();interruptIdle()});
 function animate(lon,lat,z){cancelAnimationFrame(raf);transitioning=true;interruptIdle(2900);let x=clon,y=clat,s=zoom,dx=((lon-x+540)%360)-180,now=performance.now();if(motionPreference.matches&&!explicitMotion){clon=x+dx;clat=lat;zoom=z;transitioning=false;draw();return}
  function tick(t){let f=Math.min(1,(t-now)/580);f=1-(1-f)**3;clon=x+dx*f;clat=y+(lat-y)*f;zoom=s+(z-s)*f;draw();if(f<.99999)raf=requestAnimationFrame(tick);else transitioning=false}raf=requestAnimationFrame(tick)
 }
 function markerData(){
  if(selectedCountry){let c=catalog[selectedCountry];return c?c.places.map((p,i)=>({name:p[0],lon:p[1],lat:p[2],index:i,active:i===selectedPlace})):[]}
  return Object.keys(catalog).map(id=>({id,name:id==='ARE'?'UAE':countryById[id].n,lon:catalog[id].center[0],lat:catalog[id].center[1],active:false}))
 }
 function rebuildMarkers(){markers.replaceChildren();markerList=markerData().map(m=>{let b=document.createElement('button');b.type='button';b.className='discover-marker';b.setAttribute('aria-label',m.name);b.title=m.name;let label=document.createElement('span');label.textContent=m.name;b.append(label);b.addEventListener('click',()=>m.id?chooseCountry(m.id):choosePlace(m.index));markers.append(b);return {m,b}})}
 function updateMarkers(){
  const used=[],labels=[];let priority=[...markerList].sort((a,b)=>Number(b.m.active)-Number(a.m.active)||Number(b.m.id==='KEN')-Number(a.m.id==='KEN')||Number(!!catalog[selectedCountry]?.places[b.m.index]?.[3])-Number(!!catalog[selectedCountry]?.places[a.m.index]?.[3]));
  for(const {m,b} of priority){let p=project(m.lon,m.lat),near=used.some(q=>Math.hypot(p.x-q.x,p.y-q.y)<(selectedCountry?17:31));b.hidden=p.z<.12||p.x<11||p.x>W-11||p.y<12||p.y>H-12||near;b.classList.toggle('active',m.active);if(b.hidden)continue;used.push(p);b.style.left=p.x+'px';b.style.top=p.y+'px';
    const textW=m.name.length*(W<330?4.7:5.6)+5,offset=W<330?13:15;
    const choices=(m.name==='Maasai Mara'||m.name==='Amboseli'||p.x>W*.60)?['left','right']:['right','left'];let chosen=null;
    for(let side of choices){let x=side==='left'?p.x-offset-textW:p.x+offset,box={x,y:p.y-7,w:textW,h:14};if(x<0||x+textW>W||labels.some(q=>box.x<q.x+q.w+4&&box.x+box.w+4>q.x&&Math.abs(box.y-q.y)<16)||used.some(q=>q!==p&&q.x>=box.x-4&&q.x<=box.x+box.w+4&&Math.abs(q.y-p.y)<13))continue;chosen=side;labels.push(box);break}
    b.dataset.side=chosen||choices[0];b.classList.toggle('no-label',!chosen||!!selectedCountry&&!m.active&& !catalog[selectedCountry]?.places[m.index]?.[3]);
  }
 }
 function setPhoto(file,alt){let img=$('discoverPhoto');if(file){img.src='/assets/veltraza/photos/'+file+'.webp';img.alt=alt;img.hidden=false}else{img.hidden=true}}
 function listPlaces(places){let list=$('discoverAttractions');list.replaceChildren();places.forEach((p,i)=>{let btn=document.createElement('button');btn.type='button';btn.className='discover-attraction';btn.setAttribute('aria-pressed',String(i===selectedPlace));let name=document.createElement('span'),rate=document.createElement('span');name.className='attraction-name';rate.className='attraction-rate';name.textContent=p[0];let pack=packageById[p[3]];rate.textContent=pack?priceText(pack):'Request quote';btn.append(name,rate);btn.addEventListener('click',()=>choosePlace(i));list.append(btn)});list.hidden=!places.length}
 function reset(){
  selectedCountry=null;selectedPlace=-1;countrySelect.value='';$('discoverCountryLabel').textContent='The world';$('discoverHint').textContent='Drag to rotate · Tap a country';
  $('discoverOverline').textContent='Start exploring';$('discoverTitle').textContent='One world. Countless experiences.';setPhoto('savannah-giraffe','African savannah at sunset');
  $('discoverIntro').textContent='Select a country on the globe to discover featured attractions, available journeys and starting prices.';$('discoverPrice').hidden=true;$('discoverDisclaimer').hidden=true;$('discoverAttractions').hidden=true;$('discoverKenya').hidden=false;
  updateSpinButton();drawTexture();rebuildMarkers();animate(35,8,1)
 }
 function chooseCountry(id){
  let c=countryById[id];if(!c)return;let data=catalog[id];selectedCountry=id;selectedPlace=-1;countrySelect.value=id;$('discoverCountryLabel').textContent=c.n;
  $('discoverHint').textContent=data?'Select a glowing attraction':'Drag to explore nearby countries';
  $('discoverKenya').hidden=true;$('discoverPrice').hidden=true;$('discoverDisclaimer').hidden=true;
  $('discoverOverline').textContent=data?(data.places.length+' featured attractions'):'Explore destinations';
  $('discoverTitle').textContent=c.n;setPhoto(data?.photo,'Travel inspiration for '+c.n);
  $('discoverIntro').textContent=data?'Choose an attraction to see its available package and starting rate.':'We have not published attraction rates for this country yet. Ask us about a tailor-made journey.';
  listPlaces(data?.places||[]);
  if(!data){let btn=$('discoverBook');btn.removeAttribute('data-book');btn.dataset.destination=c.n;$('discoverPackage').textContent='Tailor-made itinerary';$('discoverAmount').textContent='On request';$('discoverDuration').textContent='Custom quotation';$('discoverPrice').hidden=false}
  updateSpinButton();drawTexture();rebuildMarkers();animate(...(data?.center||c.c),data?.zoom||2.5)
 }
 function choosePlace(i){
  let data=catalog[selectedCountry],p=data?.places[i];if(!p)return;selectedPlace=i;const pack=packageById[p[3]],name=p[0];
  $('discoverOverline').textContent=countryById[selectedCountry].n;$('discoverTitle').textContent=name;setPhoto(p[4], 'Travel inspiration for '+name);
  $('discoverIntro').textContent=pack?pack.subtitle:'A personal itinerary and current rates can be arranged on request.';
  $('discoverPackage').textContent=pack?.name||'Tailor-made itinerary';$('discoverAmount').textContent=pack?priceText(pack):'On request';$('discoverDuration').textContent=pack?pack.days+' · USD per adult sharing':'Custom quotation';
  let book=$('discoverBook');if(pack){book.dataset.book=pack.name;book.removeAttribute('data-destination')}else{book.removeAttribute('data-book');book.dataset.destination=name}
  $('discoverPrice').hidden=false;$('discoverDisclaimer').hidden=!pack;listPlaces(data.places);rebuildMarkers();draw()
 }
 surface.addEventListener('pointerdown',e=>{cancelAnimationFrame(raf);transitioning=false;interruptIdle();drag={x:e.clientX,y:e.clientY,lon:clon,lat:clat,moved:false};surface.setPointerCapture(e.pointerId)});
 surface.addEventListener('pointermove',e=>{if(!drag)return;let dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(Math.hypot(dx,dy)>4)drag.moved=true;if(!drag.moved)return;clon=drag.lon-dx*.48/zoom;clat=Math.max(-80,Math.min(80,drag.lat+dy*.42/zoom));draw()});
 surface.addEventListener('pointerup',e=>{interruptIdle();if(!drag)return;let tap=!drag.moved;drag=null;if(tap){let rect=surface.getBoundingClientRect(),loc=inverse(e.clientX-rect.left,e.clientY-rect.top);let c=loc&&findCountry(...loc);if(c)chooseCountry(c.id)}});
 surface.addEventListener('pointercancel',()=>{drag=null;interruptIdle()});
 root.addEventListener('pointermove',()=>interruptIdle(),{passive:true});
 root.addEventListener('pointerdown',()=>interruptIdle(),{passive:true,capture:true});
 root.addEventListener('focusout',()=>interruptIdle(1200));
 new IntersectionObserver(entries=>{sceneVisible=entries[0].isIntersecting;lastSpin=0;if(sceneVisible)scheduleSpin();else{cancelAnimationFrame(spinRaf);spinRaf=0;root.dataset.rotation='paused'}},{threshold:.12}).observe($('discoverSphere'));
 document.addEventListener('visibilitychange',()=>{lastSpin=0;if(document.hidden){cancelAnimationFrame(spinRaf);spinRaf=0;root.dataset.rotation='paused'}else scheduleSpin()});
 $('globeReset').addEventListener('click',reset);$('discoverKenya').addEventListener('click',()=>chooseCountry('KEN'));countrySelect.addEventListener('change',()=>countrySelect.value?chooseCountry(countrySelect.value):reset());
 new ResizeObserver(resize).observe(surface);
 drawTexture();rebuildMarkers();resize();updateSpinButton();
 satellite.onload=()=>{textureReady=true;root.dataset.texture='satellite';drawTexture();draw()};
 satellite.onerror=()=>{root.dataset.texture='boundary-fallback'};
 satellite.src='/assets/veltraza/earth-satellite.webp';
 root.dataset.renderMode=gl?'webgl-3d':'cpu-3d';
})();
