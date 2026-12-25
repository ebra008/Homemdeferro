import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';
import { OrbitControls } from 'https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/controls/OrbitControls.js';

const armors = [
 {mark:'MARK I',name:'THE ESCAPE',movie:'Homem de Ferro',year:'2008',poster:'https://image.tmdb.org/t/p/w500/78lPtwv72eTNqFW9COBYI0dWDJa.jpg',url:'https://www.marvel.com/movies/iron-man',synopsis:'Capturado em uma zona de conflito, Tony Stark constrói sua primeira armadura para escapar. A experiência transforma sua visão sobre as próprias armas e dá início à jornada do Homem de Ferro.'},
 {mark:'MARK II',name:'FLIGHT PROTOTYPE',movie:'Homem de Ferro',year:'2008',poster:'https://image.tmdb.org/t/p/w500/78lPtwv72eTNqFW9COBYI0dWDJa.jpg',url:'https://www.marvel.com/movies/iron-man',synopsis:'A primeira armadura de voo completo de Tony. O protótipo prateado permite testar propulsão, altitude e mobilidade — e revela os desafios de construir uma tecnologia capaz de acompanhar seu criador.'},
 {mark:'MARK III',name:'RED & GOLD',movie:'Homem de Ferro',year:'2008',poster:'https://image.tmdb.org/t/p/w500/78lPtwv72eTNqFW9COBYI0dWDJa.jpg',url:'https://www.marvel.com/movies/iron-man',synopsis:'A icônica combinação de vermelho e dourado marca a identidade visual do herói. Com a Mark III, Tony enfrenta Obadiah Stane e assume publicamente o nome de Homem de Ferro.'},
 {mark:'MARK IV',name:'REFINED ARMOR',movie:'Homem de Ferro 2',year:'2010',poster:'https://image.tmdb.org/t/p/w500/6WBeq4fCfn7AN0o21W9qNcRF2l9.jpg',url:'https://www.marvel.com/movies/iron-man-2',synopsis:'Uma evolução mais refinada do traje, desenvolvida enquanto Tony lida com a pressão pública, a disputa pela tecnologia Stark e os efeitos do reator Arc em seu organismo.'},
 {mark:'MARK V',name:'SUITCASE ARMOR',movie:'Homem de Ferro 2',year:'2010',poster:'https://image.tmdb.org/t/p/w500/6WBeq4fCfn7AN0o21W9qNcRF2l9.jpg',url:'https://www.marvel.com/movies/iron-man-2',synopsis:'Conhecida como armadura-maleta, a Mark V foi concebida para ser transportada de forma compacta e vestida em situações de emergência. Seu visual prateado e vermelho se destaca na batalha contra Whiplash.'},
 {mark:'MARK VI',name:'TRIANGULAR ARC',movie:'Homem de Ferro 2 / Os Vingadores',year:'2010–2012',poster:'https://image.tmdb.org/t/p/w500/RYMX2wcKCBAr24UyPD7xwmjaTn.jpg',url:'https://www.marvel.com/movies/the-avengers',synopsis:'A Mark VI incorpora um reator triangular e amplia o desempenho do traje. Tony a utiliza em sua evolução como herói e na formação dos Vingadores.'},
 {mark:'MARK VII',name:'AVENGERS RESPONSE',movie:'Os Vingadores',year:'2012',poster:'https://image.tmdb.org/t/p/w500/RYMX2wcKCBAr24UyPD7xwmjaTn.jpg',url:'https://www.marvel.com/movies/the-avengers',synopsis:'Projetada para responder rapidamente a uma situação de combate, a Mark VII se monta ao redor de Tony durante a batalha de Nova York. É a armadura associada à primeira grande missão dos Vingadores.'}
];

const stage=document.querySelector('#three-stage');
const scene=new THREE.Scene();
scene.background=new THREE.Color(0x05080d);
const camera=new THREE.PerspectiveCamera(43,1,.1,100);
camera.position.set(0,0,19.8);
const renderer=new THREE.WebGLRenderer({antialias:true,alpha:false,powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(devicePixelRatio,1.8));
renderer.outputColorSpace=THREE.SRGBColorSpace;
renderer.toneMapping=THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure=1.05;
stage.appendChild(renderer.domElement);

const hemi=new THREE.HemisphereLight(0xb9d8f1,0x11131b,1.1);scene.add(hemi);
const key=new THREE.DirectionalLight(0xd8eaff,1.25);key.position.set(-4,7,10);scene.add(key);
const warm=new THREE.PointLight(0xe6b968,1.8,30);warm.position.set(0,3,5);scene.add(warm);

// The supplied photograph is the actual gallery surface, gently curved in 3D to preserve its exact design.
const texture=new THREE.TextureLoader().load('./assets/hall-of-armor.webp');
texture.colorSpace=THREE.SRGBColorSpace;
const W=22,H=W/(1280/622);
const geometry=new THREE.PlaneGeometry(W,H,100,45);
const pos=geometry.attributes.position;
for(let i=0;i<pos.count;i++){const x=pos.getX(i);pos.setZ(i,-.52*Math.pow(x/(W/2),2));}
geometry.computeVertexNormals();
const photoMaterial=new THREE.MeshStandardMaterial({map:texture,roughness:.92,metalness:.05});
const photoMesh=new THREE.Mesh(geometry,photoMaterial);photoMesh.position.z=-1;scene.add(photoMesh);

// Dimensional frame, rails and glass-like bay accents float just in front of the photographed architecture.
const frameMat=new THREE.MeshStandardMaterial({color:0x8b9bad,metalness:.82,roughness:.28,transparent:true,opacity:.24});
const goldMat=new THREE.MeshStandardMaterial({color:0xc5a66b,metalness:.8,roughness:.25,emissive:0x38270d,emissiveIntensity:.4});
function rail(x,y,z,w,h,d,material){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);m.position.set(x,y,z);scene.add(m);return m}
rail(0,H*.5-.18,.02,W,.035,.09,frameMat);
rail(0,-H*.5+.12,.02,W,.055,.12,frameMat);
rail(-W*.5+.04,0,.02,.06,H,.1,frameMat);
rail(W*.5-.04,0,.02,.06,H,.1,frameMat);
rail(0,H*.5-.75,.08,3.0,.025,.035,goldMat);

// Fine ambient dust gives depth without changing the reference artwork.
const dustGeo=new THREE.BufferGeometry(),dustCount=240,dustPos=new Float32Array(dustCount*3);
for(let i=0;i<dustCount;i++){dustPos[i*3]=(Math.random()-.5)*W;dustPos[i*3+1]=(Math.random()-.5)*H;dustPos[i*3+2]=Math.random()*2.8;}
dustGeo.setAttribute('position',new THREE.BufferAttribute(dustPos,3));
const dust=new THREE.Points(dustGeo,new THREE.PointsMaterial({color:0xc5d8e8,size:.018,transparent:true,opacity:.38}));scene.add(dust);

const controls=new OrbitControls(camera,renderer.domElement);
controls.enableDamping=true;controls.dampingFactor=.065;controls.enablePan=true;
controls.minDistance=13.5;controls.maxDistance=27;
controls.minPolarAngle=Math.PI*.34;controls.maxPolarAngle=Math.PI*.66;
controls.target.set(0,0,0);controls.rotateSpeed=.48;controls.zoomSpeed=.7;controls.panSpeed=.55;
controls.enableRotate=true;

const centers=[170,376,510,652,800,947,1090];
const hotspotLayer=document.querySelector('#hotspot-layer');
const hotspotButtons=[];
armors.forEach((a,i)=>{
 const b=document.createElement('button');b.className='armor-hotspot';b.type='button';b.dataset.label=a.mark;b.setAttribute('aria-label',`Abrir ${a.mark} — ${a.movie}`);
 b.addEventListener('click',()=>openRecord(i));hotspotLayer.appendChild(b);hotspotButtons.push(b);
 const item=document.createElement('button');item.className='index-item';item.type='button';
 item.innerHTML=`<span>0${i+1} / ${a.mark}</span><strong>${a.name}</strong>`;
 item.addEventListener('click',()=>openRecord(i));document.querySelector('#armorIndex').appendChild(item);
});

const projector=new THREE.Vector3();
function updateHotspots(){
 const rect=stage.getBoundingClientRect();
 centers.forEach((px,i)=>{
  const py=405; // approximate visual center of each armor in the supplied reference photograph
  const x=(px/1280-.5)*W;
  const y=(.5-py/622)*H;
  projector.set(x,y,.15).project(camera);
  const sx=(projector.x*.5+.5)*rect.width;
  const sy=(-projector.y*.5+.5)*rect.height;
  const visible=projector.z<1 && sx>-100 && sx<rect.width+100 && sy>-100 && sy<rect.height+100;
  const b=hotspotButtons[i];
  b.style.left=`${sx}px`;b.style.top=`${sy}px`;
  const scale=Math.max(.55,Math.min(1.35,19.8/camera.position.distanceTo(controls.target)));
  b.style.width=`${Math.max(48,rect.width*.105*scale)}px`;
  b.style.height=`${Math.max(100,rect.height*.68*scale)}px`;
  b.style.display=visible?'block':'none';
 });
}
const modal=document.querySelector('#filmModal');
function openRecord(i){
 const a=armors[i];
 document.querySelector('#filmMark').textContent=a.mark+' / '+a.name;
 document.querySelector('#filmTitle').textContent=a.movie.toUpperCase();
 document.querySelector('#filmYear').innerHTML=`${a.year} <span>•</span> MARVEL STUDIOS`;
 document.querySelector('#filmSynopsis').textContent=a.synopsis;
 const poster=document.querySelector('#filmPoster');poster.src=a.poster;poster.alt=`Pôster de ${a.movie}`;
 poster.onerror=()=>{poster.src='';poster.style.display='none'};poster.style.display='block';
 document.querySelector('#filmLink').href=a.url;
 document.querySelectorAll('.index-item').forEach((el,j)=>el.classList.toggle('active',i===j));
 modal.classList.add('open');modal.setAttribute('aria-hidden','false');
}
function closeModal(){modal.classList.remove('open');modal.setAttribute('aria-hidden','true')}
document.querySelector('#closeModal').addEventListener('click',closeModal);
document.querySelector('#backToGallery').addEventListener('click',closeModal);
modal.addEventListener('click',e=>{if(e.target===modal)closeModal()});
addEventListener('keydown',e=>{if(e.key==='Escape')closeModal()});
document.querySelector('#resetView').addEventListener('click',()=>{controls.reset();camera.position.set(0,0,19.8);controls.target.set(0,0,0);controls.update();showToast('CAMERA RESET')});
function showToast(msg){const t=document.querySelector('#toast');t.textContent=msg;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),1400)}
let resizeObserver=new ResizeObserver(resize);resizeObserver.observe(stage);
function resize(){const w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();updateHotspots()}
const clock=new THREE.Clock();
function animate(){requestAnimationFrame(animate);const t=clock.getElapsedTime();dust.rotation.y=Math.sin(t*.08)*.025;controls.update();updateHotspots();renderer.render(scene,camera)}
resize();animate();
