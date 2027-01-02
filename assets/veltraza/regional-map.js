/* Geographic detail map: NASA GIBS regional imagery and on-demand OSM street tiles.
   Source coordinates are approximate destination positions, not lodge or navigation addresses. */
window.VeltrazaRegionalMap = function(el, onSelect){
 const $=id=>document.getElementById(id), tiles=$('regionalTiles'), pins=$('regionalPins'), status=$('regionalStatus'), credit=$('regionalCredit'), satellite=$('regionalSatellite'), street=$('regionalStreet');
 let places=[], point=[0,0], center=[0,0], zoom=5, layer='satellite', chosen=-1, active=false, drag=null, frame=0, shown=new Map(), fitOnResize=false;
 const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)), wrap=x=>((x%1)+1)%1;
 function project(lon,lat){const r=clamp(lat,-85.0511,85.0511)*Math.PI/180;return [wrap((lon+180)/360),clamp((1-Math.asinh(Math.tan(r))/Math.PI)/2,0,1)]}
 function dx(x,c){return ((x-c+1.5)%1)-.5}
 function limits(){return layer==='satellite'?8:15}
 function url(z,x,y){return layer==='satellite'?'https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/BlueMarble_ShadedRelief_Bathymetry/default/GoogleMapsCompatible_Level8/'+z+'/'+y+'/'+x+'.jpg':'https://tile.openstreetmap.org/'+z+'/'+x+'/'+y+'.png'}
 function updateControls(){satellite.setAttribute('aria-pressed',String(layer==='satellite'));street.setAttribute('aria-pressed',String(layer==='street'));$('regionalZoomIn').disabled=zoom>=limits();$('regionalZoomOut').disabled=zoom<=2;
 credit.replaceChildren();const a=document.createElement('a');a.target='_blank';a.rel='noopener';a.href=layer==='satellite'?'https://www.earthdata.nasa.gov/data/tools/gibs':'https://www.openstreetmap.org/copyright';a.textContent=layer==='satellite'?'Imagery: NASA GIBS / Blue Marble':'© OpenStreetMap contributors';credit.append(a);if(layer==='street'){const report=document.createElement('a');report.href='https://www.openstreetmap.org/fixthemap';report.target='_blank';report.rel='noopener';report.textContent='Report a map issue';credit.append(' · ',report)}}
 function fit(){let w=el.clientWidth||360,h=el.clientHeight||340;const c=project(...point), pts=places.map(p=>project(p[1],p[2]));if(!pts.length){center=c;zoom=5;return}
 const xs=pts.map(p=>dx(p[0],c[0])),ys=pts.map(p=>p[1]);let minX=Math.min(...xs),maxX=Math.max(...xs),minY=Math.min(...ys),maxY=Math.max(...ys);
 center=[wrap(c[0]+(minX+maxX)/2),(minY+maxY)/2];
 const spanX=Math.max(maxX-minX,.001),spanY=Math.max(maxY-minY,.001);
 zoom=clamp(Math.floor(Math.log2(Math.min(Math.max(150,w-100)/(256*spanX),Math.max(150,h-100)/(256*spanY)))),2,Math.min(limits(),8));}
 function draw(){frame=0;if(!active||el.hidden)return;const w=el.clientWidth,h=el.clientHeight;if(!w||!h)return;const scale=256*2**zoom, n=2**zoom, left=center[0]*scale-w/2, top=center[1]*scale-h/2, keep=new Set();
 for(let y=Math.floor(top/256);y<=Math.floor((top+h-1)/256);y++){if(y<0||y>=n)continue;for(let x=Math.floor(left/256);x<=Math.floor((left+w-1)/256);x++){const xx=((x%n)+n)%n,key=layer+':'+zoom+':'+x+':'+y;keep.add(key);let img=shown.get(key);if(!img){img=document.createElement('img');img.alt='';img.draggable=false;img.decoding='async';img.referrerPolicy='strict-origin-when-cross-origin';img.addEventListener('load',reportStatus);img.addEventListener('error',()=>{img.classList.add('tile-error');reportStatus()});img.src=url(zoom,xx,y);shown.set(key,img);tiles.append(img)}img.style.transform='translate('+Math.round(x*256-left)+'px,'+Math.round(y*256-top)+'px)'}}
 for(const [key,img] of shown)if(!keep.has(key)){img.remove();shown.delete(key)}
 const buttons=Array.from(pins.children);buttons.forEach((b,i)=>{const p=project(places[i][1],places[i][2]),x=w/2+dx(p[0],center[0])*scale,y=h/2+(p[1]-center[1])*scale;b.hidden=x<14||x>w-14||y<14||y>h-14;b.style.left=x+'px';b.style.top=y+'px';b.classList.toggle('active',i===chosen);b.setAttribute('aria-pressed',String(i===chosen))});
 const selected=chosen>=0?places[chosen]:null;$('regionalMapLabel').textContent=selected?selected[0]:'Select a numbered destination';$('regionalDetailsLink').hidden=!selected;
 const meters=40075017*Math.cos(Math.atan(Math.sinh(Math.PI*(1-2*center[1]))))/scale*100;const km=meters/1000;const units=km>=1?Math.max(1,Math.round(km))+' km':Math.max(1,Math.round(meters))+' m';$('regionalScale').textContent='≈ '+units;updateControls();reportStatus()}
 function reportStatus(){if(!active)return;const images=[...shown.values()];const errors=images.filter(i=>i.classList.contains('tile-error')).length;const ready=images.filter(i=>i.complete&&i.naturalWidth>0).length;status.textContent=errors?'Some map imagery is unavailable. Destination list and map links still work.':ready===images.length?'':'Loading map imagery…';status.hidden=!status.textContent}
 function schedule(){if(!frame)frame=requestAnimationFrame(draw)}
 function makePins(){pins.replaceChildren();places.forEach((p,i)=>{const b=document.createElement('button');b.type='button';b.className='regional-pin';b.textContent=i+1;b.setAttribute('aria-label',p[0]);b.title=p[0];b.addEventListener('click',()=>onSelect(i));pins.append(b)})}
 function select(index){fitOnResize=false;chosen=index;if(index>=0&&places[index]){center=project(places[index][1],places[index][2]);zoom=Math.max(zoom,layer==='satellite'?8:11);zoom=Math.min(zoom,limits())}schedule()}
 function setLayer(next){if(layer===next)return;layer=next;zoom=Math.min(zoom,limits());if(chosen>=0&&layer==='street')zoom=Math.max(zoom,11);schedule()}
 function adjust(n){zoom=clamp(zoom+n,2,limits());schedule()}
 satellite.addEventListener('click',()=>setLayer('satellite'));street.addEventListener('click',()=>setLayer('street'));
 $('regionalZoomIn').addEventListener('click',()=>adjust(1));$('regionalZoomOut').addEventListener('click',()=>adjust(-1));$('regionalFit').addEventListener('click',()=>{fit();schedule()});
 el.addEventListener('pointerdown',e=>{if(e.button!==0||e.target.closest('button,a'))return;drag={id:e.pointerId,x:e.clientX,y:e.clientY,c:[...center]};el.setPointerCapture(e.pointerId)});
 el.addEventListener('pointermove',e=>{if(!drag||e.pointerId!==drag.id)return;const s=256*2**zoom;center=[wrap(drag.c[0]-(e.clientX-drag.x)/s),clamp(drag.c[1]-(e.clientY-drag.y)/s,0,1)];schedule()});
 const end=e=>{if(drag&&drag.id===e.pointerId)drag=null};el.addEventListener('pointerup',end);el.addEventListener('pointercancel',end);
 el.addEventListener('keydown',e=>{if(e.target!==el)return;const step=70/(256*2**zoom);if(e.key==='ArrowLeft')center[0]=wrap(center[0]-step);else if(e.key==='ArrowRight')center[0]=wrap(center[0]+step);else if(e.key==='ArrowUp')center[1]=clamp(center[1]-step,0,1);else if(e.key==='ArrowDown')center[1]=clamp(center[1]+step,0,1);else if(e.key==='+'||e.key==='=')adjust(1);else if(e.key==='-')adjust(-1);else return;e.preventDefault();schedule()});
 new ResizeObserver(()=>{if(active){if(fitOnResize){fit();fitOnResize=false}schedule()}}).observe(el);
 return {open(c,p){point=c;places=p;chosen=-1;active=true;el.hidden=false;makePins();fit();fitOnResize=true;schedule()},select,close(){active=false;el.hidden=true;cancelAnimationFrame(frame);frame=0;tiles.replaceChildren();shown.clear();pins.replaceChildren()},fit(){fit();schedule()}};
};
