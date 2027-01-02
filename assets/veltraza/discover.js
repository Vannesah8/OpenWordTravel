/* VELTRAZA interactive globe: GPU-rendered sphere, country boundaries, local package catalogue. */
(()=>{
 const root=document.getElementById('discoverGlobe'); if(!root)return;
 const $=id=>document.getElementById(id),canvas=$('discoverCanvas'),markers=$('discoverMarkers'),countrySelect=$('discoverCountrySelect');
 const countries=window.VEL_COUNTRIES.slice();
 for(const [id,n,c] of [['MDV','Maldives',[73.5,4.2]],['MUS','Mauritius',[57.55,-20.25]],['SYC','Seychelles',[55.55,-4.5]],['SGP','Singapore',[103.82,1.32]]])if(!countries.some(x=>x.id===id))countries.push({id,n,c,p:[]});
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
 // Expanded curated destinations. Coordinates are approximate map positions, not routing directions.
 // Rates are linked only to the existing package catalogue; otherwise the quote flow is used.
 Object.assign(catalog,{
  BWA:{center:[24,-21],zoom:5,places:[['Okavango Delta',22.85,-19.3],['Chobe National Park',24.9,-18.3],['Makgadikgadi Pans',25.5,-20.6]]},
  NAM:{center:[17,-22],zoom:4.7,places:[['Etosha National Park',16.7,-19.1],['Sossusvlei',15.3,-24.73],['Swakopmund',14.52,-22.68]]},
  ZWE:{center:[29.6,-19],zoom:5.8,places:[['Victoria Falls',25.85,-17.93],['Hwange National Park',26.7,-19.1],['Great Zimbabwe',30.93,-20.27]]},
  ZMB:{center:[28,-14],zoom:5,places:[['Livingstone & Victoria Falls',25.86,-17.92],['South Luangwa',31.8,-13.1],['Lower Zambezi',29.5,-15.6]]},
  ETH:{center:[39.7,8.5],zoom:5.2,places:[['Lalibela',39.04,12.03],['Simien Mountains',38.1,13.2],['Lake Tana',37.4,12.0],['Addis Ababa',38.76,9.02]]},
  EGY:{center:[29.8,26],zoom:5,places:[['Pyramids of Giza',31.13,29.98],['Luxor',32.64,25.7],['Aswan',32.9,24.09],['Sharm El Sheikh',34.33,27.92]]},
  MAR:{center:[-6.3,31.8],zoom:5.7,places:[['Marrakech',-8.0,31.63],['Fes',-5.0,34.04],['Chefchaouen',-5.27,35.17],['Merzouga',-4.01,31.1]]},
  GHA:{center:[-1.1,7.6],zoom:8,places:[['Cape Coast',-1.25,5.1],['Kakum National Park',-1.36,5.35],['Mole National Park',-2.0,9.6],['Accra',-.2,5.56]]},
  SEN:{center:[-14.5,14.5],zoom:8,places:[['Dakar',-17.44,14.69],['Gorée Island',-17.4,14.67],['Saint-Louis',-16.49,16.03],['Saloum Delta',-16.48,13.92]]},
  MOZ:{center:[35.3,-18],zoom:4.3,places:[['Bazaruto Archipelago',35.44,-21.65],['Tofo Beach',35.55,-23.85],['Maputo',32.58,-25.97],['Island of Mozambique',40.74,-15.03]]},
  MUS:{center:[57.55,-20.25],zoom:25,places:[['Le Morne',57.32,-20.46],['Grand Baie',57.58,-20.01],['Chamarel',57.39,-20.43]]},
  SYC:{center:[55.55,-4.5],zoom:25,places:[['Mahé',55.45,-4.68],['Praslin',55.73,-4.32],['La Digue',55.84,-4.36]]},
  MDG:{center:[46.8,-19.5],zoom:4.5,places:[['Avenue of the Baobabs',44.42,-20.25],['Nosy Be',48.25,-13.32],['Andasibe',48.43,-18.93]]},
  GBR:{center:[-3,54.5],zoom:6,places:[['London',-.13,51.51],['Edinburgh',-3.19,55.95],['Lake District',-3.1,54.5],['Bath',-2.36,51.38]]},
  IRL:{center:[-8,53.3],zoom:11,places:[['Dublin',-6.26,53.35],['Cliffs of Moher',-9.43,52.97],['Killarney',-9.51,52.06]]},
  PRT:{center:[-8,39.6],zoom:9,places:[['Lisbon',-9.14,38.72],['Porto',-8.61,41.15],['Algarve',-8.0,37.1],['Sintra',-9.38,38.8]]},
  DEU:{center:[10.5,51.2],zoom:7,places:[['Berlin',13.4,52.52],['Munich',11.58,48.14],['Neuschwanstein Castle',10.75,47.56],['Black Forest',8.2,48.0]]},
  NLD:{center:[5.4,52.1],zoom:16,places:[['Amsterdam',4.9,52.37],['Rotterdam',4.48,51.92],['Keukenhof',4.55,52.27]]},
  AUT:{center:[13.5,47.6],zoom:12,places:[['Vienna',16.37,48.2],['Salzburg',13.04,47.8],['Hallstatt',13.65,47.56]]},
  NOR:{center:[9.5,62.5],zoom:4.8,places:[['Oslo',10.75,59.91],['Bergen',5.33,60.39],['Geirangerfjord',7.1,62.1],['Tromsø',18.96,69.65]]},
  ISL:{center:[-19.2,64.9],zoom:8,places:[['Reykjavík',-21.94,64.15],['Golden Circle',-20.3,64.3],['Jökulsárlón',-16.2,64.08]]},
  TUR:{center:[34,39],zoom:5,places:[['Istanbul',28.98,41.01],['Cappadocia',34.83,38.65],['Antalya',30.71,36.9],['Pamukkale',29.12,37.92]]},
  HRV:{center:[16.5,44.8],zoom:9,places:[['Dubrovnik',18.09,42.65],['Split',16.44,43.51],['Plitvice Lakes',15.6,44.88]]},
  SAU:{center:[44.5,23.7],zoom:4.2,places:[['AlUla',37.92,26.62],['Riyadh',46.67,24.71],['Jeddah',39.17,21.54],['Red Sea coast',38.0,25.0]]},
  QAT:{center:[51.2,25.3],zoom:25,places:[['Doha',51.53,25.29],['Katara Cultural Village',51.53,25.36],['Khor Al Adaid',51.39,24.62]]},
  OMN:{center:[57.8,20.8],zoom:5.5,places:[['Muscat',58.41,23.59],['Nizwa',57.53,22.93],['Salalah',54.09,17.02],['Wadi Shab',59.24,22.84]]},
  JOR:{center:[36.3,31.2],zoom:10,places:[['Petra',35.44,30.33],['Wadi Rum',35.42,29.57],['Amman',35.93,31.95],['Dead Sea',35.57,31.7]]},
  IND:{center:[79.7,22.2],zoom:3,places:[['Taj Mahal',78.04,27.18],['Jaipur',75.79,26.92],['Goa',73.83,15.49],['Kerala',76.27,9.96],['Varanasi',83.0,25.32]]},
  LKA:{center:[80.7,7.8],zoom:11,places:[['Sigiriya',80.76,7.96],['Kandy',80.64,7.29],['Galle',80.22,6.03],['Yala National Park',81.5,6.38]]},
  NPL:{center:[84.1,28.1],zoom:9,places:[['Kathmandu',85.32,27.71],['Pokhara',83.99,28.21],['Chitwan National Park',84.33,27.52],['Everest region',86.9,27.98]]},
  THA:{center:[100.7,14.4],zoom:4.6,places:[['Bangkok',100.5,13.75],['Chiang Mai',98.99,18.79],['Phuket',98.34,7.9],['Krabi',98.9,8.09]]},
  VNM:{center:[106.1,16],zoom:4.2,places:[['Hanoi',105.85,21.03],['Ha Long Bay',107.09,20.92],['Hội An',108.33,15.88],['Ho Chi Minh City',106.7,10.78]]},
  MYS:{center:[107.5,4.0],zoom:4.0,places:[['Kuala Lumpur',101.69,3.14],['Langkawi',99.73,6.35],['Penang',100.33,5.42],['Kota Kinabalu',116.07,5.98]]},
  SGP:{center:[103.82,1.32],zoom:35,places:[['Marina Bay',103.86,1.28],['Gardens by the Bay',103.86,1.28],['Sentosa',103.83,1.25]]},
  PHL:{center:[122.4,12.4],zoom:4.1,places:[['Palawan',118.74,9.74],['Boracay',121.93,11.97],['Bohol',124.15,9.85],['Manila',120.98,14.6]]},
  KOR:{center:[127.8,36],zoom:10,places:[['Seoul',126.98,37.57],['Busan',129.08,35.18],['Jeju Island',126.53,33.5]]},
  CHN:{center:[104.5,34.5],zoom:2,places:[['Beijing',116.4,39.9],['Great Wall near Beijing',116.57,40.43],['Xi’an',108.94,34.34],['Shanghai',121.47,31.23],['Guilin',110.29,25.27]]},
  KHM:{center:[104.8,12.8],zoom:9,places:[['Angkor Wat',103.87,13.41],['Phnom Penh',104.92,11.56],['Koh Rong',103.23,10.72]]},
  AUS:{center:[133,-25],zoom:2.4,places:[['Sydney',151.21,-33.87],['Great Barrier Reef',146.8,-17.0],['Uluru',131.04,-25.34],['Melbourne',144.96,-37.81],['Perth',115.86,-31.95]]},
  NZL:{center:[173,-41],zoom:4.8,places:[['Auckland',174.76,-36.85],['Rotorua',176.25,-38.14],['Queenstown',168.66,-45.03],['Milford Sound',167.92,-44.67]]},
  USA:{center:[-98,38],zoom:2.2,places:[['New York',-74.01,40.71],['Grand Canyon',-112.11,36.06],['Yellowstone',-110.59,44.43],['Los Angeles',-118.24,34.05],['Orlando',-81.38,28.54]]},
  CAN:{center:[-98,55],zoom:1.8,places:[['Banff National Park',-115.57,51.18],['Niagara Falls',-79.07,43.08],['Vancouver',-123.12,49.28],['Québec City',-71.21,46.81]]},
  MEX:{center:[-102,24],zoom:3.5,places:[['Mexico City',-99.13,19.43],['Chichén Itzá',-88.57,20.68],['Cancún',-86.85,21.16],['Cabo San Lucas',-109.91,22.89]]},
  CRI:{center:[-84.2,9.9],zoom:14,places:[['Arenal Volcano',-84.7,10.46],['Monteverde',-84.83,10.3],['Manuel Antonio',-84.15,9.39]]},
  BRA:{center:[-52,-12],zoom:2.4,places:[['Rio de Janeiro',-43.17,-22.91],['Iguaçu Falls',-54.44,-25.69],['Manaus & Amazon',-60.02,-3.12],['Salvador',-38.5,-12.97]]},
  ARG:{center:[-64,-37],zoom:2.8,places:[['Buenos Aires',-58.38,-34.6],['Patagonia & El Calafate',-72.27,-50.34],['Iguazú Falls',-54.45,-25.68],['Mendoza',-68.85,-32.89]]},
  PER:{center:[-75.3,-9.8],zoom:3.6,places:[['Machu Picchu',-72.55,-13.16],['Cusco',-71.97,-13.52],['Lima',-77.04,-12.05],['Lake Titicaca',-69.95,-15.84]]},
  CHL:{center:[-71,-32],zoom:2.6,places:[['Santiago',-70.67,-33.45],['Atacama Desert',-68.2,-22.91],['Torres del Paine',-73.0,-51.0]]},
  COL:{center:[-73.6,6.0],zoom:4.5,places:[['Cartagena',-75.5,10.4],['Medellín',-75.58,6.25],['Bogotá',-74.07,4.71],['Coffee region',-75.57,4.62]]}
 });
 // Extend the existing markets without implying these attractions are included in listed packages.
 catalog.KEN.places.push(['Samburu National Reserve',37.53,.62],['Lamu Old Town',40.9,-2.27],['Lake Naivasha',36.35,-.76],['Mount Kenya',37.31,-.15],['Watamu',40.02,-3.35],['Hell’s Gate National Park',36.32,-.91]);
 catalog.TZA.places.push(['Tarangire National Park',35.96,-3.9],['Lake Manyara',35.79,-3.57],['Nyerere National Park',38.0,-8.0]);
 catalog.UGA.places.push(['Kibale National Park',30.39,.48],['Jinja',33.2,.43]);
 catalog.RWA.places.push(['Lake Kivu',29.25,-1.83],['Nyungwe National Park',29.23,-2.5],['Kigali',30.06,-1.95]);
 catalog.ZAF.places.push(['Garden Route',22.5,-34.0],['Johannesburg',28.04,-26.2],['Drakensberg',29.08,-29.0]);
 catalog.FRA.places.push(['Mont-Saint-Michel',-1.51,48.64],['Loire Valley',.68,47.39]);
 catalog.ITA.places.push(['Florence',11.25,43.77],['Lake Como',9.26,45.98]);
 catalog.ESP.places.push(['Seville',-5.98,37.39],['Granada',-3.6,37.18],['Mallorca',2.9,39.6]);
 catalog.GRC.places.push(['Crete',25.13,35.34],['Mykonos',25.33,37.45]);
 catalog.ARE.places.push(['Sharjah',55.4,25.35],['Ras Al Khaimah',55.95,25.8]);
 catalog.IDN.places.push(['Yogyakarta',110.37,-7.8],['Lombok',116.33,-8.58]);
 catalog.JPN.places.push(['Osaka',135.5,34.69],['Hiroshima',132.46,34.39],['Nara',135.8,34.69]);

 const regionalElement=$('regionalMap'), regionalMap=window.VeltrazaRegionalMap(regionalElement,i=>choosePlace(i));
 const destinationSearch=$('destinationSearch');
 function hideRegional(){regionalMap.close();$('discoverSphere').hidden=false;root.classList.remove('regional-active');$('destinationBrowse').hidden=true;$('destinationLocation').hidden=true}
 function showRegional(c,data){$('discoverSphere').hidden=true;root.classList.add('regional-active');regionalMap.open(data?.center||c.c,data?.places||[]);$('destinationBrowse').hidden=!data;$('destinationLocation').hidden=true;destinationSearch.value=''}
 function locationFor(p){$('destinationLocation').hidden=false;$('destinationCoordinates').textContent='Approx. location: '+Math.abs(p[2]).toFixed(2)+'° '+(p[2]<0?'S':'N')+' · '+Math.abs(p[1]).toFixed(2)+'° '+(p[1]<0?'W':'E');$('destinationMapLink').href='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(p[0]+' '+countryById[selectedCountry].n)}
 const kenyaDescriptions={
 'Maasai Mara':'Open savannah, wildlife drives and seasonal migration experiences in southwestern Kenya.',
 'Amboseli':'Elephant herds and views towards Mount Kilimanjaro in southern Kenya.',
 'Diani Beach':'Indian Ocean beaches on Kenya’s south coast, ideal for coastal stays.',
 'Lake Nakuru':'A Rift Valley lake and national park with birdlife and wildlife viewing.',
 'Nairobi National Park':'A wildlife park just south of Nairobi, convenient for city-based safari itineraries.',
 'Tsavo':'A vast safari region in southeastern Kenya, with red-earth landscapes and diverse wildlife.',
 'Samburu National Reserve':'A northern Kenya reserve beside the Ewaso Ng’iro River.',
 'Lamu Old Town':'A historic Swahili coastal town on Lamu Island.',
 'Lake Naivasha':'A freshwater lake in the Great Rift Valley, with birdlife and nearby nature experiences.',
 'Mount Kenya':'A highland mountain landscape with walking and trekking experiences.',
 'Watamu':'A coastal destination near Malindi, known for beaches and marine environments.',
 'Hell’s Gate National Park':'A Rift Valley landscape near Naivasha with cliffs, gorges and outdoor activities.'
 };
 const countryById=Object.fromEntries(countries.map(c=>[c.id,c]));
 const packageById=Object.fromEntries(packages.map(p=>[p.id,p]));
 const priceText=p=>'From $'+p.priceUSD.toLocaleString('en-US');
 const sortedCountries=[...countries].sort((a,b)=>a.n.localeCompare(b.n));
 for(const [label,items] of [['Featured destinations',sortedCountries.filter(c=>catalog[c.id])],['Other countries',sortedCountries.filter(c=>!catalog[c.id])]]){let group=document.createElement('optgroup');group.label=label;for(const c of items){let o=document.createElement('option');o.value=c.id;o.textContent=c.n;group.append(o)}countrySelect.append(group)}
 root.dataset.markets=Object.keys(catalog).length;
 root.dataset.attractions=Object.values(catalog).reduce((sum,c)=>sum+c.places.length,0);
 const worldIntro=root.dataset.attractions+' attractions across '+root.dataset.markets+' featured countries. Select a country for destinations and starting prices.';
 $('discoverIntro').textContent=worldIntro;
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
  for(const c of countries){tctx.beginPath();c.p.forEach(plotPolygon);if(!textureReady){tctx.fillStyle=catalog[c.id]?'#3d6970':'#2a4e5d';tctx.fill('evenodd')}tctx.lineWidth=textureReady?.68:.9;tctx.strokeStyle=textureReady?'rgba(218,228,222,.21)':'#78959a';tctx.stroke()}
  refreshTexture();
 }
 // The globe is rendered as a lit 3D sphere. The fragment shader casts each pixel into sphere space,
 // rotates the surface by longitude/latitude, and samples a locally generated geographic texture.
 let gl=null,program=null,uniforms=null,glTex=null,cloudTex=null,ctx2=null,cloudReady=false,cloudShift=0;
 try{
  gl=canvas.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:false});
  if(gl){
   const shader=(type,source)=>{let s=gl.createShader(type);gl.shaderSource(s,source);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(s));return s};
   const vs=shader(gl.VERTEX_SHADER,'attribute vec2 a_pos;void main(){gl_Position=vec4(a_pos,0.,1.);}');
   const fs=shader(gl.FRAGMENT_SHADER,`precision highp float;
    uniform vec2 u_size;uniform vec2 u_center;uniform float u_zoom;uniform sampler2D u_map;uniform sampler2D u_clouds;uniform float u_cloudReady;uniform float u_cloudShift;
    const float PI=3.14159265359;void main(){
    vec2 pos=(gl_FragCoord.xy-u_size*.5)/(min(u_size.x,u_size.y)*.447*u_zoom);float r=length(pos);
    if(r>1.){
      float sunlight=.20+.80*clamp(dot(normalize(pos),normalize(vec2(-.67,.39))),0.,1.);
      float halo=(exp(-(r-1.)*85.)*.64+exp(-(r-1.)*27.)*.13)*sunlight;
      gl_FragColor=vec4(.30,.56,.91,halo);return;
    }
    float z=sqrt(max(0.,1.-dot(pos,pos)));float a=u_center.y;
    float latitude=asin(clamp(pos.y*cos(a)+z*sin(a),-1.,1.));
    float longitude=atan(pos.x,z*cos(a)-pos.y*sin(a))+u_center.x;
    vec2 uv=vec2(fract(longitude/(2.*PI)+.5),.5-latitude/PI);
    vec3 col=texture2D(u_map,uv).rgb;
    vec3 normal=vec3(pos,z);
    const vec3 sun=vec3(-.67,.39,.632);
    float solar=dot(normal,sun);
    float day=max(0.,solar);
    float light=mix(.32,1.13,smoothstep(-.09,.80,solar));
    light=mix(light,max(light,.72),smoothstep(1.25,2.7,u_zoom));
    // Fade the independent cloud layer during close-up exploration.
    // The alpha mask is derived from the webgl-earth cloud texture.
    float cloud=0.;float shadow=0.;
    if(u_cloudReady>.5&&u_zoom<2.7){
      vec2 cloudUV=vec2(fract(uv.x+u_cloudShift+pos.x*.003),clamp(uv.y+pos.y*.004,0.,1.));
      float fade=1.-smoothstep(1.25,2.7,u_zoom);
      cloud=smoothstep(.035,.98,texture2D(u_clouds,cloudUV).r)*fade*.82;
      shadow=texture2D(u_clouds,vec2(fract(cloudUV.x+.004),clamp(cloudUV.y-.003,0.,1.))).r*fade*(.10+.07*day);
    }
    // Soft ocean reflection and blue atmospheric scattering.
    float ocean=smoothstep(.025,.13,col.b-col.r)*smoothstep(.02,.10,col.b-col.g);
    float glint=max(0.,dot(normal,normalize(sun+vec3(0.,0.,1.))));
    glint*=glint;glint*=glint;glint*=glint;glint*=glint;
    vec3 daylight=mix(vec3(.86,.93,1.),vec3(1.025,1.,.97),day);
    vec3 c=col*light*daylight*(1.-shadow)+vec3(.16,.22,.26)*glint*ocean*day;
    c=mix(c,vec3(.89,.93,.97)*(.37+.67*day),cloud);
    float rim=1.-z;rim=rim*rim*rim;
    vec3 air=mix(vec3(.09,.19,.34),vec3(.32,.56,.91),smoothstep(0.,.75,day));
    c=mix(c,air,rim*(.30+.40*day));
    float edge=1.-smoothstep(.994,1.,r);gl_FragColor=vec4(c,edge);
   }`);
   program=gl.createProgram();gl.attachShader(program,vs);gl.attachShader(program,fs);gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
   gl.useProgram(program);let b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);let a=gl.getAttribLocation(program,'a_pos');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
   uniforms={size:gl.getUniformLocation(program,'u_size'),center:gl.getUniformLocation(program,'u_center'),zoom:gl.getUniformLocation(program,'u_zoom'),cloudReady:gl.getUniformLocation(program,'u_cloudReady'),cloudShift:gl.getUniformLocation(program,'u_cloudShift')};gl.uniform1i(gl.getUniformLocation(program,'u_map'),0);gl.uniform1i(gl.getUniformLocation(program,'u_clouds'),1);gl.activeTexture(gl.TEXTURE0);glTex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,glTex);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.REPEAT);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
   cloudTex=gl.createTexture();gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,cloudTex);
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.REPEAT);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
   gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([0,0,0,255]));
   gl.activeTexture(gl.TEXTURE0);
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
 function refreshTexture(){if(gl){gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,glTex);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,tex)}else texPixels=tctx.getImageData(0,0,tex.width,tex.height).data}
 function radius(){return Math.min(W,H)*.447*zoom}
 function project(lon,lat){let a=clat*rad,x=(lon-clon)*rad,y=lat*rad,s=Math.sin(y),c=Math.cos(y);let z=Math.sin(a)*s+Math.cos(a)*c*Math.cos(x);let R=radius();return {x:W/2+R*c*Math.sin(x),y:H/2-R*(Math.cos(a)*s-Math.sin(a)*c*Math.cos(x)),z}}
 function inverse(x,y){let R=radius(),xx=(x-W/2)/R,yy=(H/2-y)/R,rr=xx*xx+yy*yy;if(rr>1)return null;let z=Math.sqrt(1-rr),a=clat*rad,lat=Math.asin(Math.max(-1,Math.min(1,yy*Math.cos(a)+z*Math.sin(a))));let lon=Math.atan2(xx,z*Math.cos(a)-yy*Math.sin(a))/rad+clon;return [((lon+540)%360)-180,lat/rad]}
 function drawFallback(){
  if(!texPixels||!W)return;const size=surface.width, h=surface.height, data=ctx2.createImageData(size,h),out=data.data,R=Math.min(size,h)*.447*zoom,ca=Math.cos(clat*rad),sa=Math.sin(clat*rad),delta=clon*rad;
  for(let y=0;y<h;y++){let py=(h*.5-y)/R;for(let x=0;x<size;x++){let px=(x-size*.5)/R,rr=px*px+py*py;if(rr>1)continue;let z=Math.sqrt(1-rr),lat=Math.asin(Math.max(-1,Math.min(1,py*ca+z*sa))),lon=Math.atan2(px,z*ca-py*sa)+delta,tu=(((lon/TAU+.5)%1+1)%1*tex.width)|0,tv=Math.max(0,Math.min(tex.height-1,((.5-lat/PI)*tex.height)|0)),i=(tv*tex.width+tu)*4,j=(y*size+x)*4;let solar=Math.max(0,Math.min(1,(-.67*px+.39*py+.632*z+.09)/.89));let light=.32+.81*solar*solar*(3-2*solar);if(zoom>1.9)light=Math.max(light,.65);out[j]=texPixels[i]*light;out[j+1]=texPixels[i+1]*light;out[j+2]=texPixels[i+2]*light;out[j+3]=255}}
  ctx2.putImageData(data,0,0)
 }
 let lastRegionKey='',pendingDraw=0,markerFrame=0;
 const surfaceDpr=()=>gl?Math.min(devicePixelRatio||1,W<=360?1.05:1.3):Math.min(1,280/Math.max(1,W));
 function resizeSurface(){let d=surfaceDpr(),sw=Math.max(1,Math.round(W*d)),sh=Math.max(1,Math.round(H*d));if(surface.width!==sw||surface.height!==sh){surface.width=sw;surface.height=sh}}
 function setRegionVisible(visible){if(regional.hidden===visible)regional.hidden=!visible}
 function drawRegional(){
  const show=!!selectedCountry&&!transitioning&&!drag&&zoom>1.25;
  setRegionVisible(show);if(!show){lastRegionKey='';return}
  const key=[selectedCountry,clon,clat,zoom,W,H,textureReady].join('/');if(key===lastRegionKey)return;lastRegionKey=key;
  const d=regional.width/W;rctx.setTransform(d,0,0,d,0,0);rctx.clearRect(0,0,W,H);
  const c=countryById[selectedCountry];if(!c)return;
  rctx.beginPath();
  for(const poly of c.p){for(const ring of poly){
   // Country close-up is near its center. Skip any ring behind the horizon instead of drawing a long false closing edge.
   const projected=ring.map(q=>project(q[0],q[1]));
   if(!projected.length||projected.some(v=>v.z<=0))continue;
   rctx.moveTo(projected[0].x,projected[0].y);for(let i=1;i<projected.length;i++)rctx.lineTo(projected[i].x,projected[i].y);rctx.closePath()
  }}
  rctx.fillStyle='rgba(235,190,83,.22)';rctx.fill('evenodd');
  rctx.save();rctx.shadowColor='#f1c77e';rctx.shadowBlur=9;rctx.strokeStyle='#f2d19a';rctx.lineWidth=1.7;rctx.stroke();rctx.restore();
 }
 function draw(forceMarkers=false){
  if(!W||!H)return;
  if(gl){gl.viewport(0,0,surface.width,surface.height);gl.uniform2f(uniforms.size,surface.width,surface.height);gl.uniform2f(uniforms.center,clon*rad,clat*rad);gl.uniform1f(uniforms.zoom,zoom);gl.uniform1f(uniforms.cloudReady,cloudReady?1:0);gl.uniform1f(uniforms.cloudShift,cloudShift);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}else drawFallback();
  drawRegional();
  if(!transitioning&&(forceMarkers||performance.now()-markerFrame>=28)){markerFrame=performance.now();updateMarkers()}
 }
 function requestDraw(){if(!pendingDraw)pendingDraw=requestAnimationFrame(()=>{pendingDraw=0;draw()})}
 function resize(){
  const rect=surface.getBoundingClientRect(),newW=rect.width,newH=rect.height;if(!newW||!newH)return;
  W=newW;H=newH;const rw=Math.round(W*Math.min(1.5,devicePixelRatio||1)),rh=Math.round(H*Math.min(1.5,devicePixelRatio||1));
  resizeSurface();if(regional.width!==rw||regional.height!==rh){regional.width=rw;regional.height=rh;lastRegionKey=''}
  draw(true)
 }
 function contains(lon,lat,ring){let hit=false;for(let i=0,j=ring.length-1;i<ring.length;j=i++){let [x,y]=ring[i],[u,v]=ring[j];if((y>lat)!=(v>lat)&&lon<(u-x)*(lat-y)/(v-y)+x)hit=!hit}return hit}
 function findCountry(lon,lat){return countries.find(c=>c.p.some(poly=>contains(lon,lat,poly[0])&&!poly.slice(1).some(r=>contains(lon,lat,r))))}
 function interruptIdle(delay=2500){idleUntil=performance.now()+delay;lastSpin=0}
 function updateSpinButton(){spinButton.hidden=!!selectedCountry;$('globeReset').hidden=!selectedCountry;spinButton.textContent=userPaused||(motionPreference.matches&&!explicitMotion)?'Resume rotation':'Pause rotation';spinButton.setAttribute('aria-pressed',String(userPaused||(motionPreference.matches&&!explicitMotion)))}
 let explicitMotion=false,pendingPanel=null,returningToWorld=false;
 const panel=$('discoverPanel');
 function rotationAllowed(t){return sceneVisible&&!document.hidden&&!selectedCountry&&!drag&&!transitioning&&!userPaused&&(!motionPreference.matches||explicitMotion)&&!markers.matches(':focus-within')&&t>=idleUntil}
 function spin(t){
  spinRaf=0;
  if(!sceneVisible||document.hidden)return;
  if(rotationAllowed(t)){
   if(!lastSpin){lastSpin=t;root.dataset.rotation='moving'}
   let dt=t-lastSpin;
   if(dt>=(gl?31:85)){clon=((clon+Math.min(dt,110)*.0036+540)%360)-180;cloudShift=(cloudShift+Math.min(dt,110)*.00000075)%1;lastSpin=t;draw()}
  }else{lastSpin=0;root.dataset.rotation='paused'}
  spinRaf=requestAnimationFrame(spin);
 }
 function scheduleSpin(){if(!spinRaf&&sceneVisible&&!document.hidden)spinRaf=requestAnimationFrame(spin)}
 spinButton.addEventListener('click',()=>{if(motionPreference.matches&&!explicitMotion){explicitMotion=true;userPaused=false}else userPaused=!userPaused;interruptIdle(userPaused?0:350);updateSpinButton();scheduleSpin()});
 motionPreference.addEventListener('change',()=>{explicitMotion=false;updateSpinButton();interruptIdle()});
 function finishFlight(){
  transitioning=false;root.dataset.flight='idle';lastRegionKey='';
  if(pendingPanel){const update=pendingPanel;pendingPanel=null;update()}
  rebuildMarkers();markers.classList.remove('is-flying');panel.classList.remove('is-flying');panel.inert=false;panel.removeAttribute('aria-busy');draw(true);
  if(returningToWorld&&!selectedCountry){returningToWorld=false;spinButton.focus({preventScroll:true});interruptIdle(500);scheduleSpin()}
 }
 const smoothstep=x=>{const q=Math.max(0,Math.min(1,x));return q*q*(3-2*q)};
 function animate(lon,lat,z){
  cancelAnimationFrame(raf);cancelAnimationFrame(pendingDraw);pendingDraw=0;transitioning=true;root.dataset.flight='moving';markers.classList.add('is-flying');panel.classList.add('is-flying');panel.inert=true;panel.setAttribute('aria-busy','true');interruptIdle(3200);setRegionVisible(false);
  const x=clon,y=clat,startZoom=zoom,dx=((lon-x+540)%360)-180,dy=lat-y,dist=Math.hypot(dx*Math.cos((y+lat)*.5*rad),dy),now=performance.now();
  const bothClose=startZoom>2&&z>2,mid=bothClose&&dist>16?Math.min(1.5,startZoom,z):null,duration=mid?1350:dist>75?1200:950;
  if(motionPreference.matches&&!explicitMotion){clon=x+dx;clat=lat;zoom=z;finishFlight();return}
  let elapsed=0,previous=now;
  function tick(t){
   elapsed+=Math.min(48,Math.max(1,t-previous));previous=t;let q=Math.min(1,elapsed/duration),pan=smoothstep(q/.91);
   clon=x+dx*pan;clat=y+dy*pan;
   if(mid){let f=q<.45?smoothstep(q/.45):smoothstep((q-.45)/.55);zoom=q<.45?Math.exp(Math.log(startZoom)*(1-f)+Math.log(mid)*f):Math.exp(Math.log(mid)*(1-f)+Math.log(z)*f)}
   else{let f=smoothstep(q);zoom=Math.exp(Math.log(startZoom)*(1-f)+Math.log(z)*f)}
   if(q>=1){clon=x+dx;clat=lat;zoom=z;finishFlight()}
   else{draw();raf=requestAnimationFrame(tick)}
  }
  raf=requestAnimationFrame(tick)
 }
 function markerData(){
  if(selectedCountry){let c=catalog[selectedCountry];return c?c.places.map((p,i)=>({name:p[0],lon:p[1],lat:p[2],index:i,active:i===selectedPlace})):[]}
  return Object.keys(catalog).map(id=>({id,name:id==='ARE'?'UAE':countryById[id].n,lon:catalog[id].center[0],lat:catalog[id].center[1],active:false}))
 }
 let markerPriority=[];
 function rebuildMarkers(){
  markers.replaceChildren();markerList=markerData().map(m=>{let b=document.createElement('button');b.type='button';b.className='discover-marker';b.setAttribute('aria-label',m.name);b.title=m.name;b.hidden=true;let label=document.createElement('span');label.textContent=m.name;b.append(label);b.addEventListener('click',()=>m.id?chooseCountry(m.id):choosePlace(m.index));markers.append(b);return {m,b,off:true,side:'',noLabel:false,transform:''}});
  markerPriority=[...markerList].sort((a,b)=>Number(b.m.active)-Number(a.m.active)||Number(b.m.id==='KEN')-Number(a.m.id==='KEN')||Number(!!catalog[selectedCountry]?.places[b.m.index]?.[3])-Number(!!catalog[selectedCountry]?.places[a.m.index]?.[3])||Number(!!catalog[b.m.id]?.photo)-Number(!!catalog[a.m.id]?.photo));
  markerPriority.forEach(({m,b})=>b.classList.toggle('active',m.active));
 }
 function updateMarkers(){
  const used=[],labels=[],countryMode=!!selectedCountry,minSpacing=countryMode?17:(W<340?33:31);
  for(const item of markerPriority){const {m,b}=item,p=project(m.lon,m.lat),near=used.some(q=>(p.x-q.x)**2+(p.y-q.y)**2<minSpacing*minSpacing);
    const hidden=p.z<.12||p.x<10||p.x>W-10||p.y<12||p.y>H-12||near;
    if(hidden!==item.off){b.hidden=hidden;item.off=hidden}if(hidden)continue;used.push(p);
    const transform='translate3d('+p.x.toFixed(2)+'px,'+p.y.toFixed(2)+'px,0) translate(-50%,-50%)';if(transform!==item.transform){b.style.transform=transform;item.transform=transform}
    const textW=m.name.length*(W<330?4.7:5.6)+5,offset=W<330?13:15,choices=(m.name==='Maasai Mara'||m.name==='Amboseli'||p.x>W*.60)?['left','right']:['right','left'];let chosen=null;
    for(let side of choices){let x=side==='left'?p.x-offset-textW:p.x+offset,box={x,y:p.y-7,w:textW,h:14};if(x<0||x+textW>W||labels.some(q=>box.x<q.x+q.w+4&&box.x+box.w+4>q.x&&Math.abs(box.y-q.y)<16)||used.some(q=>q!==p&&q.x>=box.x-4&&q.x<=box.x+box.w+4&&Math.abs(q.y-p.y)<13))continue;chosen=side;labels.push(box);break}
    const side=chosen||choices[0],noLabel=!chosen;if(side!==item.side){b.dataset.side=side;item.side=side}if(noLabel!==item.noLabel){b.classList.toggle('no-label',noLabel);item.noLabel=noLabel}
  }
 }
 function setPhoto(file,alt){let img=$('discoverPhoto');img.parentElement.classList.toggle('is-placeholder',!file);if(file){img.src='/assets/veltraza/photos/'+file+'.webp';img.alt=alt;img.hidden=false}else{img.hidden=true}}
 function listPlaces(places){let list=$('discoverAttractions'),scroll=list.dataset.country===selectedCountry?list.scrollTop:0;list.dataset.country=selectedCountry||'';list.replaceChildren();places.forEach((p,i)=>{let btn=document.createElement('button');btn.type='button';btn.className='discover-attraction';btn.setAttribute('aria-pressed',String(i===selectedPlace));let number=document.createElement('span');number.className='destination-number';number.textContent=i+1;let name=document.createElement('span'),rate=document.createElement('span');name.className='attraction-name';rate.className='attraction-rate';name.textContent=p[0];let pack=packageById[p[3]];rate.textContent=pack?priceText(pack):'Request quote';btn.append(number,name,rate);btn.addEventListener('click',()=>choosePlace(i));list.append(btn)});list.hidden=!places.length;list.scrollTop=scroll;filterPlaces()}
 function filterPlaces(){const q=destinationSearch.value.trim().toLocaleLowerCase();let count=0;for(const b of $('discoverAttractions').children){const match=b.querySelector('.attraction-name').textContent.toLocaleLowerCase().includes(q);b.hidden=!match;if(match)count++}$('destinationCount').textContent=count+' destination'+(count===1?'':'s')+(q?' found':' in this country')}
 destinationSearch.addEventListener('input',filterPlaces);
 function reset(){
  if(!selectedCountry&&!transitioning)return;
  hideRegional();returningToWorld=true;userPaused=false;selectedCountry=null;selectedPlace=-1;countrySelect.value='';$('discoverCountryLabel').textContent='The world';$('discoverHint').textContent='Drag to rotate · Tap a country';
  pendingPanel=()=>{$('discoverOverline').textContent='';$('discoverTitle').textContent='Choose a country';setPhoto('savannah-tree','Acacia tree on the African savannah at sunset');
   $('discoverIntro').textContent=worldIntro;$('discoverPrice').hidden=true;$('discoverDisclaimer').hidden=true;$('discoverAttractions').hidden=true;$('discoverKenya').hidden=false;$('discoverBack').hidden=true};
  updateSpinButton();animate(clon,clat,1)
 }
 function chooseCountry(id){
  let c=countryById[id];if(!c)return;if(transitioning){cancelAnimationFrame(raf);finishFlight()}returningToWorld=false;let data=catalog[id];selectedCountry=id;selectedPlace=-1;countrySelect.value=id;$('discoverCountryLabel').textContent=c.n;
  $('discoverHint').textContent=data?'Choose a numbered pin or destination':'Explore this region on the map';
  pendingPanel=()=>{
   $('discoverKenya').hidden=true;$('discoverBack').hidden=false;$('discoverPrice').hidden=true;$('discoverDisclaimer').hidden=true;
   $('discoverOverline').textContent=data?(data.places.length+' featured attractions'):'Explore destinations';
   $('discoverTitle').textContent=c.n;setPhoto(data?.photo,'Travel inspiration for '+c.n);
   $('discoverIntro').textContent=data?'Choose an attraction to see its available package and starting rate.':'We have not published attraction rates for this country yet. Ask us about a tailor-made journey.';
   showRegional(c,data);listPlaces(data?.places||[]);
   if(!data){let btn=$('discoverBook');btn.removeAttribute('data-book');btn.dataset.destination=c.n;$('discoverPackage').textContent='Tailor-made itinerary';$('discoverAmount').textContent='On request';$('discoverDuration').textContent='Custom quotation';$('discoverPrice').hidden=false}
  };
  updateSpinButton();const show=pendingPanel;pendingPanel=null;if(show)show();rebuildMarkers();draw(true)
 }
 function choosePlace(i){
  let data=catalog[selectedCountry],p=data?.places[i];if(!p)return;selectedPlace=i;const pack=packageById[p[3]],name=p[0];
  $('discoverOverline').textContent=countryById[selectedCountry].n;$('discoverTitle').textContent=name;setPhoto(p[4], 'Travel inspiration for '+name);
  $('discoverIntro').textContent=(selectedCountry==='KEN'&&kenyaDescriptions[name])||pack?.subtitle||'A tailor-made visit to '+name+' in '+countryById[selectedCountry].n+' can be arranged on request.';
  $('discoverPackage').textContent=pack?.name||'Tailor-made itinerary';$('discoverAmount').textContent=pack?priceText(pack):'On request';$('discoverDuration').textContent=pack?pack.days+' · '+pack.style+' · USD per adult sharing':'Custom quotation';
  let book=$('discoverBook');if(pack){book.dataset.book=pack.name;book.removeAttribute('data-destination')}else{book.removeAttribute('data-book');book.dataset.destination=name}
  regionalMap.select(i);locationFor(p);$('discoverPrice').hidden=false;$('discoverDisclaimer').hidden=!pack;listPlaces(data.places);rebuildMarkers();draw(true)
 }
 surface.addEventListener('pointerdown',e=>{cancelAnimationFrame(raf);if(transitioning)finishFlight();interruptIdle();drag={x:e.clientX,y:e.clientY,lon:clon,lat:clat,moved:false};surface.setPointerCapture(e.pointerId)});
 surface.addEventListener('pointermove',e=>{if(!drag)return;let dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(Math.hypot(dx,dy)>4)drag.moved=true;if(!drag.moved)return;clon=drag.lon-dx*.48/zoom;clat=Math.max(-80,Math.min(80,drag.lat+dy*.42/zoom));requestDraw()});
 surface.addEventListener('pointerup',e=>{interruptIdle();if(!drag)return;let tap=!drag.moved;drag=null;if(tap){let rect=surface.getBoundingClientRect(),loc=inverse(e.clientX-rect.left,e.clientY-rect.top);let c=loc&&findCountry(...loc);if(c){chooseCountry(c.id);return}}draw(true)});
 surface.addEventListener('pointercancel',()=>{drag=null;interruptIdle();draw(true)});
 root.addEventListener('pointermove',()=>interruptIdle(),{passive:true});
 root.addEventListener('pointerdown',()=>interruptIdle(),{passive:true,capture:true});
 root.addEventListener('focusout',()=>interruptIdle(1200));
 new IntersectionObserver(entries=>{sceneVisible=entries[0].isIntersecting;lastSpin=0;if(sceneVisible)scheduleSpin();else{cancelAnimationFrame(spinRaf);spinRaf=0;root.dataset.rotation='paused'}},{threshold:.12}).observe($('discoverSphere'));
 document.addEventListener('visibilitychange',()=>{lastSpin=0;if(document.hidden){cancelAnimationFrame(spinRaf);spinRaf=0;root.dataset.rotation='paused'}else scheduleSpin()});
 $('globeReset').addEventListener('click',reset);
 $('discoverBack').addEventListener('click',()=>{
  reset();$('discoverSphere').scrollIntoView({block:'center',behavior:motionPreference.matches?'instant':'smooth'})
 });$('discoverKenya').addEventListener('click',()=>chooseCountry('KEN'));countrySelect.addEventListener('change',()=>countrySelect.value?chooseCountry(countrySelect.value):reset());
 new ResizeObserver(resize).observe(surface);
 drawTexture();rebuildMarkers();resize();updateSpinButton();
 const cloudImage=new Image();

 // Small desktop shortcut. Precompute the sphere projection once, then rotate
 // the texture by shifting longitude. No second WebGL context or asset requests.
 const dock=$('cornerGlobe'),desktop=matchMedia('(min-width:1024px)');
 const booking=$('bookingModal'),sphere=$('discoverSphere');
 let explorerInView=false,dockFrame=0,dockLast=0,dockLongitude=35,paintDock;
 function prepareDock(){
  const globe=dock.querySelector('canvas'),ctx=globe.getContext('2d');
  const atlas=document.createElement('canvas'),w=1024,h=w/2;
  atlas.width=w;atlas.height=h;
  const map=atlas.getContext('2d');
  map.drawImage(tex,0,0,w,h);
  if(cloudReady){
   map.globalCompositeOperation='screen';map.globalAlpha=.72;
   map.drawImage(cloudImage,0,0,w,h);
  }
  const pixels=map.getImageData(0,0,w,h).data,size=globe.width;
  const frame=ctx.createImageData(size,size),out=frame.data;
  const indices=new Int32Array(size*size),lights=new Float32Array(indices.length),rims=new Float32Array(indices.length);
  const latitude=9*rad,cos=Math.cos(latitude),sin=Math.sin(latitude);
  for(let i=0;i<indices.length;i++){
   const x=((i%size)+.5)*2/size-1,y=1-(Math.floor(i/size)+.5)*2/size;
   if(x*x+y*y>1)continue;
   const z=Math.sqrt(1-x*x-y*y);
   const u=Math.atan2(x,z*cos-y*sin)/TAU+.5,v=.5-Math.asin(y*cos+z*sin)/PI;
   indices[i]=Math.min(h-1,Math.floor(v*h))*w+Math.floor(u*w);
   const solar=-.67*x+.39*y+.632*z,t=Math.max(0,Math.min(1,(solar+.09)/.89));
   lights[i]=.32+.81*t*t*(3-2*t);
   rims[i]=Math.pow(1-z,3)*(.24+.45*Math.max(0,solar));
   out[4*i+3]=255;
  }
  return longitude=>{
   const shift=Math.round(longitude*w/360);
   for(let i=0;i<indices.length;i++){
    const light=lights[i];if(!light)continue;
    const uv=indices[i],j=((uv&~(w-1))+((uv+shift)&(w-1)))*4;
    const rim=rims[i],lit=light*(1-rim);
    out[4*i]=pixels[j]*lit+rim*55;out[4*i+1]=pixels[j+1]*lit+rim*103;out[4*i+2]=pixels[j+2]*lit+rim*169;
   }
   ctx.putImageData(frame,0,0);
  };
 }
 function rotateDock(time){
  if(!dockLast)dockLast=time;
  const dt=time-dockLast;
  if(dt>=48){
   dockLongitude=(dockLongitude+Math.min(dt,125)*.008)%360;
   paintDock(dockLongitude);dockLast=time;
  }
  dockFrame=requestAnimationFrame(rotateDock);
 }
 function syncDock(){
  cancelAnimationFrame(dockFrame);dockFrame=0;dockLast=0;
  dock.hidden=!desktop.matches||explorerInView||booking.classList.contains('open');
  if(dock.hidden||document.hidden)return;
  if(!paintDock)paintDock=prepareDock();
  paintDock(dockLongitude);
  if(!userPaused&&(!motionPreference.matches||explicitMotion)&&!dock.matches(':hover,:focus')){
   dockFrame=requestAnimationFrame(rotateDock);
  }
 }
 dock.addEventListener('click',()=>{
  countrySelect.focus({preventScroll:true});
  root.scrollIntoView({block:'center',behavior:motionPreference.matches?'instant':'smooth'});
 });
 for(const event of ['pointerenter','pointerleave','focus','blur'])dock.addEventListener(event,syncDock);
 desktop.addEventListener('change',syncDock);
 motionPreference.addEventListener('change',syncDock);
 spinButton.addEventListener('click',syncDock);
 document.addEventListener('visibilitychange',syncDock);
 new MutationObserver(syncDock).observe(booking,{attributes:true,attributeFilter:['class']});
 new IntersectionObserver(([entry])=>{
  explorerInView=entry.intersectionRatio>=.45;
  syncDock();
 },{threshold:.45}).observe(sphere);

 satellite.onload=()=>{textureReady=true;root.dataset.texture='satellite';drawTexture();draw();paintDock=null;syncDock()};
 satellite.onerror=()=>{root.dataset.texture='boundary-fallback'};
 satellite.src='/assets/veltraza/earth-satellite.webp';
 if(gl){
  cloudImage.decoding='async';root.dataset.clouds='loading';
  cloudImage.onload=()=>{
   gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,cloudTex);
   gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,cloudImage);
   gl.activeTexture(gl.TEXTURE0);cloudReady=true;root.dataset.clouds='ready';requestDraw();paintDock=null;syncDock()
  };
  cloudImage.onerror=()=>{root.dataset.clouds='unavailable'};
  cloudImage.src='/assets/veltraza/earth-clouds.webp';
 }else root.dataset.clouds='fallback';
 root.dataset.renderMode=gl?'webgl-3d':'cpu-3d';
})();
