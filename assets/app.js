// Naija in Motion. Copyright (c) 2026 Ma'ajo Lawasanjo (@maajolawasanjo). MIT License.
const $=id=>document.getElementById(id),MAXP=17.6,K=.02,RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const disp=n=>n==='Federal Capital Territory'?'FCT (Abuja)':n,s_=n=>S.find(s=>s.n===n);
const cv=$('cv'),stage=$('stage'),R=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true});R.setPixelRatio(Math.min(devicePixelRatio,innerWidth<860?1.5:2));
const sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(innerWidth<860&&innerHeight>innerWidth?48:38,1,.1,220);
sc.add(new THREE.HemisphereLight(0xffffff,0x334466,.95));const dl=new THREE.DirectionalLight(0xffffff,.9);dl.position.set(-6,12,8);sc.add(dl);
const root=new THREE.Group();sc.add(root);const meshes=[];
let layer='none',sel=null,hov=null,cmpN=null,showAll=false,spin=false,tourT=null,W=0,H=0,ci=-1;
const col=v=>new THREE.Color(getComputedStyle(document.documentElement).getPropertyValue(v).trim()||'#2b3c73');
S.forEach((s,i)=>{const shapes=[];
 s.d.split('M').filter(Boolean).forEach(r=>{const p=r.replace('Z','').split('L').map(q=>q.split(',').map(Number));if(p.length>2)shapes.push(new THREE.Shape(p.map(([x,y])=>new THREE.Vector2((x-505)*K,-(y-415)*K))))});
 const g=new THREE.ExtrudeGeometry(shapes,{depth:1,bevelEnabled:false});
 const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({color:0x2b3c73,roughness:.6,metalness:.1,transparent:true}));
 m.rotation.x=-Math.PI/2;m.scale.z=.01;m.userData.n=s.n;m.add(new THREE.LineSegments(new THREE.EdgesGeometry(g,40),new THREE.LineBasicMaterial({color:0x0b1226,transparent:true,opacity:.75})));
 root.add(m);meshes.push(m);s.m=m;s.i=i;s.h=0;s.th=.3;s.c=new THREE.Color(0x2b3c73);s.tc=s.c.clone();s.op=1;
 s.w=new THREE.Vector3();
 const lb=document.createElement('div');lb.className='lb';lb.textContent=disp(s.n);stage.appendChild(lb);s.lb=lb;
 $('sl').insertAdjacentHTML('beforeend',`<option value="${disp(s.n)}">`)});
// centroid in world space from bounding boxes of the geometry
S.forEach(s=>{s.m.geometry.computeBoundingBox();const b=s.m.geometry.boundingBox;s.w.set((b.min.x+b.max.x)/2,0,-(b.min.y+b.max.y)/2)});
const hubs=Object.keys(HUB),fx=new THREE.Group(),rings=[],dots=[];sc.add(fx);fx.visible=false;
hubs.forEach(n=>{const s=s_(n),r=new THREE.Mesh(new THREE.RingGeometry(.25,.32,40),new THREE.MeshBasicMaterial({color:0xf2b84b,transparent:true,side:THREE.DoubleSide}));r.rotation.x=-Math.PI/2;r.position.set(s.w.x,1.75,s.w.z);fx.add(r);rings.push(r);
 if(n!=='Lagos'){const a=s_('Lagos').w.clone().setY(1.9),b=s.w.clone().setY(1.9),mid=a.clone().add(b).multiplyScalar(.5).setY(3.4),cu=new THREE.QuadraticBezierCurve3(a,mid,b);
  fx.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(cu.getPoints(40)),new THREE.LineBasicMaterial({color:0xf2b84b,transparent:true,opacity:.5})));
  const d=new THREE.Mesh(new THREE.SphereGeometry(.1),new THREE.MeshBasicMaterial({color:0xffe9b0}));fx.add(d);dots.push([d,cu,Math.random()])}});
function paint(){const base=col('--base'),gold=col('--gold');
 S.forEach(s=>{const d=I[s.n];let c=base,h=.3;
  if(layer==='zones'){c=new THREE.Color(Z[d.z][1]);h=.45}
  else if(layer==='pop'){c=new THREE.Color().setHSL(.44,.55,.2+d.pop/MAXP*.4);h=.2+d.pop/MAXP*2.6}
  else if(layer==='tech'){if(HUB[s.n]){c=gold.clone().lerp(base,.3);h=1.7}else h=.2}
  s.tc=c;s.th=h});
 fx.visible=layer==='tech';
 $('leg').innerHTML=Object.values(Z).map(z=>`<span><i style="background:${z[1]}"></i>${z[0]}</span>`).join('');$('leg').classList.toggle('s',layer==='zones');
 document.querySelectorAll('[data-l]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===layer))}
function setLayer(l){layer=l;paint()}
let ini=0;const pm=()=>innerHeight>innerWidth?.3:0;const asp=()=>W&&H?W/H:1.6,fitW=w=>w*1.12/(2*Math.tan(cam.fov*Math.PI/360)*asp()),hd=()=>Math.max(17,fitW(19));
const C={tgt:new THREE.Vector3(),th:-1.3,ph:1.1,d:27},G={tgt:new THREE.Vector3(),th:0,ph:.95,d:17},VO={x:0,y:0};
const CAM=[[0,.95],[.4,.9],[-.35,.8],[.25,.6],[0,.95]];
const LC={};let lgaG=null,lhov=null,lsel=null,lgaT=0,TT=0;
const ll=document.createElement('div');ll.className='lb';stage.appendChild(ll);
const dust=new THREE.Points(new THREE.BufferGeometry().setFromPoints(Array.from({length:260},()=>new THREE.Vector3((Math.random()-.5)*34,Math.random()*9,(Math.random()-.5)*28))),new THREE.PointsMaterial({color:0xf2b84b,size:.07,transparent:true,opacity:.4}));sc.add(dust);
const grid=new THREE.GridHelper(44,44,0x8899cc,0x8899cc);grid.material.transparent=true;grid.material.opacity=.12;grid.position.y=-.02;sc.add(grid);
function shp(d){const a=[];d.split('M').filter(Boolean).forEach(r=>{const p=r.replace('Z','').split('L').map(q=>q.split(',').map(Number));if(p.length>2)a.push(new THREE.Shape(p.map(([x,y])=>new THREE.Vector2((x-505)*K,-(y-415)*K))))});return a}
function lgas(n){if(LC[n])return LC[n];const L=LG[n]||[],g=new THREE.Group(),r=L.map(l=>Math.sqrt(l.a)),mn=Math.min(...r),mx=Math.max(...r),zc=new THREE.Color(Z[I[n].z][1]);
 const arr=L.map((l,i)=>{const t=(Math.sqrt(l.a)-mn)/((mx-mn)||1),ge=new THREE.ExtrudeGeometry(shp(l.d),{depth:1,bevelEnabled:false}),m=new THREE.Mesh(ge,new THREE.MeshStandardMaterial({color:zc.clone().offsetHSL(0,0,(t-.5)*.22),roughness:.55,metalness:.1}));
  m.rotation.x=-Math.PI/2;m.scale.z=.01;m.userData.l=l.n;m.add(new THREE.LineSegments(new THREE.EdgesGeometry(ge,40),new THREE.LineBasicMaterial({color:0x0b1226,opacity:.8,transparent:true})));
  ge.computeBoundingBox();const b=ge.boundingBox;g.add(m);return{n:l.n,a:l.a,t,i,m,h:0,w:new THREE.Vector3((b.min.x+b.max.x)/2,0,-(b.min.y+b.max.y)/2)}});
 g.visible=false;root.add(g);return LC[n]={g,arr}}
function showLga(n){if(lgaG)lgaG.g.visible=false;lgaG=lgas(n);lgaG.g.visible=true;lgaG.arr.forEach(l=>{l.h=0;l.m.scale.z=.01});lgaT=TT;lsel=lhov=null}
const LGI_DEF='These blocks are approximate LGA areas drawn from ward locations, not official boundaries. Taller and brighter means larger land area. Hover or click one, and click it again to deselect.';
function stateD(s){const b=s.m.geometry.boundingBox;return Math.max(6.5,Math.max(b.max.x-b.min.x,b.max.y-b.min.y)*1.9,fitW(b.max.x-b.min.x))}
function view(){if(!sel)return;const a=s_(sel);if(cmpN){const b=s_(cmpN);G.tgt.copy(a.w).add(b.w).multiplyScalar(.5);G.d=Math.max(9,a.w.distanceTo(b.w)*1.5+6,fitW(a.w.distanceTo(b.w)+7));G.ph=.9}else{G.tgt.copy(a.w);G.d=stateD(a);G.ph=.85}}
function unfocus(){lsel=null;view();document.querySelectorAll('[data-l2]').forEach(x=>x.setAttribute('aria-pressed',false));const t=$('lgi');if(t)t.textContent=LGI_DEF}
function setCmp(o){cmpN=o||null;lsel=null;document.querySelectorAll('[data-l2]').forEach(x=>x.setAttribute('aria-pressed',false));const cr=$('cres'),c=$('cmp');if(c)c.value=o||'';if(!o){cr.innerHTML='';view();return}const n=sel,a=I[n],b=I[o];cr.innerHTML=[[n,a],[o,b]].map(([k,v])=>`<div class="cr"><span>${disp(k)}</span><div class="bar"><b style="width:${v.pop/MAXP*100}%"></b></div><em>${v.lo===v.hi?v.lo:v.lo+'–'+v.hi}m</em></div>`).join('')+`<p class="sm">${disp(n)} has about ${(a.pop/b.pop).toFixed(1)} times the people of ${disp(o)} (estimates). The map frames both states. Choose the blank option to clear it.</p>`;view()}
function focusL(n){if(lsel===n)return unfocus();const l=lgaG&&lgaG.arr.find(x=>x.n===n);if(!l)return;lsel=n;G.tgt.set(l.w.x,0,l.w.z);G.d=4.2;G.ph=.75;
 $('lgi').innerHTML=`<b>${n}</b>: about ${l.a.toLocaleString()} km² (approximate). One of ${lgaG.arr.length} LGAs in ${disp(sel)}.`;document.querySelectorAll('[data-l2]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l2===n))}
function select(n){if(Q.on)return;sfx('open');sel=n;cmpN=null;stage.classList.add('zoomed');const s=s_(n),d=I[n],z=Z[d.z],hub=HUB[n],rank=[...S].sort((a,b)=>I[b.n].pop-I[a.n].pop).findIndex(x=>x.n===n)+1;
 const P=$('panel');P.innerHTML=`<button class="grab" aria-label="Expand or collapse panel"></button><button class="x" aria-label="Close and zoom out">×</button><h2>${disp(n)}</h2><p class="zn"><i style="background:${z[1]}"></i>${z[0]} zone</p><p class="sm"><b>${FACT[n][0]}.</b> ${FACT[n][1]}</p><div class="row"><button class="btn" id="shr">Share card</button><button class="btn" id="mk" aria-pressed="${MINE===n}">This is my state</button></div><div class="big"><span id="num">0</span><small>million people (estimates vary)</small></div><div class="bar"><b id="bf"></b></div><p class="sm">Ranks ${rank} of 37 by population. The bar compares it with the most populous state.</p>${PNOTE[n]?`<p class="sm">${PNOTE[n]}</p>`:''}<dl><dt>Capital</dt><dd>${d.cap}</dd>${CITY[n]?`<dt>Largest urban area</dt><dd>${CITY[n][0]} <small>(about ${CITY[n][1]} million, UN 2026 estimate)</small></dd>`:''}<dt>Area</dt><dd>${AREA[n].toLocaleString()} km²</dd><dt>Major cities</dt><dd>${d.cities}</dd><dt>Main industries</dt><dd>${d.ind}</dd>${hub?`<dt>Tech scene</dt><dd>${hub}</dd>`:''}</dl><label class="sm">Compare with<br><select id="cmp"><option value="">Choose a state</option>${S.filter(x=>x.n!==n).map(x=>`<option value="${x.n}">${disp(x.n)}</option>`).join('')}</select></label><div id="cres"></div><p class="dl">LGAs (${(LG[n]||[]).length})</p><div class="chips">${(LG[n]||[]).map(l=>`<button data-l2="${l.n}" aria-pressed="false">${l.n}</button>`).join('')}</div><p class="sm" id="lgi">${LGI_DEF}</p>`;
 P.classList.add('open');P.scrollTop=0;P.classList.remove('tall');$('shr').onclick=()=>share(n);$('mk').onclick=()=>setMine(MINE===n?null:n);P.querySelector('.grab').onclick=()=>P.classList.toggle('tall');P.querySelector('.x').onclick=clear;P.querySelectorAll('[data-l2]').forEach(b=>{b.onmouseenter=()=>lhov=b.dataset.l2;b.onmouseleave=()=>lhov=null;b.onclick=()=>focusL(b.dataset.l2)});
 $('cmp').onchange=e=>setCmp(e.target.value);
 requestAnimationFrame(()=>$('bf').style.width=d.pop/MAXP*100+'%');
 const t0=performance.now();(function c(now){const k=RM?1:Math.min(1,(now-t0)/900);$('num').textContent=k<1?(d.pop*(1-Math.pow(1-k,3))).toFixed(1):(d.lo===d.hi?d.lo.toFixed(1):d.lo.toFixed(1)+'–'+d.hi.toFixed(1));$('num').classList.toggle('rg',k>=1&&d.lo!==d.hi);if(k<1)requestAnimationFrame(c)})(t0);
 lsel=null;view();showLga(n)}
function clear(){if(lgaG){lgaG.g.visible=false;lgaG=null}lsel=lhov=null;sel=null;cmpN=null;stage.classList.remove('zoomed');$('panel').classList.remove('open');G.tgt.set(0,0,0);G.d=hd();G.ph=CAM[Math.max(ci,0)][1]-pm()}
function stopTour(){clearInterval(tourT);tourT=null;$('bt').setAttribute('aria-pressed',false)}
const act={names(b){showAll=!showAll;b.setAttribute('aria-pressed',showAll)},spin(b){spin=!spin;b.setAttribute('aria-pressed',spin)},zin(){G.d=Math.max(4,G.d*.8)},zout(){G.d=Math.min(hd()*1.4,G.d*1.25)},reset(){stopTour();clear();G.th=0},
 tour(b){if(tourT)return stopTour();let t=0;b.setAttribute('aria-pressed',true);setLayer('tech');const go=()=>select(hubs[t++%hubs.length]);go();tourT=setInterval(go,4500)}};
document.querySelectorAll('[data-a]').forEach(b=>{if(b.dataset.a==='tour')b.id='bt';b.onclick=()=>act[b.dataset.a](b)});
document.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>setLayer(layer===b.dataset.l?'none':b.dataset.l));
const ray=new THREE.Raycaster(),mv=new THREE.Vector2();let drag=null;
function pick(e){const r=cv.getBoundingClientRect();mv.set((e.clientX-r.left)/r.width*2-1,-((e.clientY-r.top)/r.height)*2+1);ray.setFromCamera(mv,cam);if(lgaG){const hl=ray.intersectObjects(lgaG.arr.map(x=>x.m),false)[0];lhov=hl?hl.object.userData.l:null}else lhov=null;const h=ray.intersectObjects(meshes,false)[0];hov=h?h.object.userData.n:null;cv.style.cursor=hov?'pointer':'grab';return hov}
const pts=new Map();let pinch=0;cv.addEventListener('pointerdown',e=>{pts.set(e.pointerId,[e.clientX,e.clientY]);drag={x:e.clientX,y:e.clientY,m:0};stopTour()});cv.addEventListener('pointercancel',e=>{pts.delete(e.pointerId);pinch=0;drag=null});
cv.addEventListener('pointermove',e=>{if(pts.has(e.pointerId))pts.set(e.pointerId,[e.clientX,e.clientY]);if(pts.size===2){const[a,b]=[...pts.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pinch)G.d=Math.min(hd()*1.4,Math.max(4,G.d*pinch/d));pinch=d;if(drag)drag.m+=99;return}if(drag&&e.buttons){const dx=e.clientX-drag.x,dy=e.clientY-drag.y;drag.m+=Math.abs(dx)+Math.abs(dy);drag.x=e.clientX;drag.y=e.clientY;G.th-=dx*.006;G.ph=Math.min(1.5,Math.max(.2,G.ph-dy*.005))}else if(e.pointerType==='mouse')pick(e)});
cv.addEventListener('pointerup',e=>{pts.delete(e.pointerId);pinch=0;if(drag&&drag.m<6){const n=pick(e);if(Q.on){answer(n);drag=null;return}if(lhov)focusL(lhov);else if(n&&n!==sel)select(n);else if(sel)clear()}drag=null;if(e.pointerType!=='mouse'){hov=null;lhov=null}});
cv.addEventListener('pointerleave',()=>{hov=null;lhov=null});
cv.addEventListener('wheel',e=>{if(e.ctrlKey||sel){e.preventDefault();G.d=Math.min(hd()*1.4,Math.max(4,G.d*Math.exp(e.deltaY*.0015)))}},{passive:false});
addEventListener('keydown',e=>{if(e.key==='Escape'&&sel){if(lsel)unfocus();else if(cmpN)setCmp('');else clear()}});
$('q').addEventListener('change',e=>{const v=e.target.value.trim().toLowerCase(),m=S.find(s=>disp(s.n).toLowerCase()===v||s.n.toLowerCase()===v||(v==='abuja'&&s.n.startsWith('Federal')));if(m){select(m.n);e.target.value='';e.target.blur()}});
const card=$('card');$('dots').innerHTML=CH.map(()=>'<i></i>').join('');
function chapter(i){if(Q.on){ci=i;return}const c=CH[i];card.classList.add('sw');setTimeout(()=>{$('ct').textContent=c[0];$('cp').textContent=c[1];card.classList.remove('sw')},ci<0?0:220);ci=i;setLayer(c[2]);if(!sel){G.th=CAM[i][0];G.ph=CAM[i][1]-pm()}[...$('dots').children].forEach((d,j)=>d.classList.toggle('a',j===i))}
function onScroll(){const st=$('story'),r=st.getBoundingClientRect(),p=Math.min(.999,Math.max(0,-r.top/(st.offsetHeight-innerHeight))),i=Math.floor(p*CH.length);if(i!==ci)chapter(i);$('hint').style.opacity=p<.02&&!sel?1:0}
addEventListener('scroll',onScroll,{passive:true});
const T0=performance.now(),gold=new THREE.Color(0xf2b84b);
function frame(now){requestAnimationFrame(frame);const T=(now-T0)/1000,w=cv.clientWidth,h=cv.clientHeight;if(!w)return;TT=T;dust.rotation.y=T*.02;
 if(w!==W||h!==H){W=w;H=h;R.setSize(w,h,false);cam.aspect=w/h;if(!ini){ini=1;G.d=hd();C.d=hd()*1.5}else if(!sel&&!Q.on)G.d=hd()}
 if(spin)G.th+=.004;const e=RM?1:.07;C.th+=(G.th-C.th)*e;C.ph+=(G.ph-C.ph)*e;C.d+=(G.d-C.d)*e;C.tgt.lerp(G.tgt,e);
 const th=C.th+(sel||drag?0:Math.sin(T*.25)*.07);cam.position.set(C.tgt.x+C.d*Math.sin(C.ph)*Math.sin(th),C.tgt.y+C.d*Math.cos(C.ph),C.tgt.z+C.d*Math.sin(C.ph)*Math.cos(th));cam.lookAt(C.tgt);
 const dk=innerWidth>860||innerWidth>innerHeight;VO.x+=((dk?(sel?.17:-.1)*W:0)-VO.x)*.08;VO.y+=((dk?0:(sel?.22*H:-.08*H))-VO.y)*.08;cam.setViewOffset(W,H,VO.x,VO.y,W,H);cam.updateMatrixWorld();
 S.forEach(s=>{const k=RM?1:Math.min(1,Math.max(0,(T-.3-s.i*.05)/1)),rise=1-Math.pow(1-k,3),on=s.n===sel||s.n===cmpN;
  s.h+=((((s.n===sel&&lgaG)?.22:s.th+(s.n===sel?.9:0))+(s.n===cmpN||s.n===Q.rev?.7:0)+(s.n===hov&&s.n!==sel?.3:0))-s.h)*.12;s.m.scale.z=Math.max(.01,(s.h+(sel?0:Math.sin(T*.9+s.w.x*.45+s.w.z*.3)*.06))*rise);
  s.c.lerp(s.tc,.1);const mt=s.m.material;mt.color.copy(s.c);const qc=s.n===Q.rev?okc:s.n===Q.wrong?badc:null;mt.emissive.copy(qc||gold).multiplyScalar(qc?.5:(s.n===hov&&!Q.on?.22:on?.12:s.n===MINE?.14:0));
  s.op+=((sel&&!on?.2:1)-s.op)*.1;mt.opacity=s.op;
  const v=((showAll||s.n===hov||on)&&!(s.n===sel&&lgaG)&&!Q.on)||s.n===Q.rev||s.n===Q.wrong;s.lb.classList.toggle('v',v&&k>.6);
  if(v){const p=s.w.clone();p.y=s.m.scale.z+.12;p.project(cam);s.lb.style.transform=`translate(${(p.x*.5+.5)*W}px,${(-p.y*.5+.5)*H}px) translate(-50%,-100%)`}});
 if(lgaG&&sel){lgaG.g.position.y=s_(sel).m.scale.z+.004;lgaG.arr.forEach(l=>{const k=RM?1:Math.min(1,Math.max(0,(T-lgaT-.3-l.i*.01)/.6)),tg=k>0?(.1+l.t*.55)*(1-Math.pow(1-k,3))+(l.n===lhov?.25:0)+(l.n===lsel?.35:0):0;l.h+=(tg-l.h)*.18;l.m.scale.z=Math.max(.01,l.h);l.m.material.emissive.copy(gold).multiplyScalar(l.n===lhov?.3:l.n===lsel?.2:0)});
 const nm=lhov||lsel,l=nm&&lgaG.arr.find(x=>x.n===nm);ll.classList.toggle('v',!!l);if(l){const p=l.w.clone();p.y=lgaG.g.position.y+l.m.scale.z+.1;p.project(cam);ll.textContent=`${l.n} · about ${l.a.toLocaleString()} km²`;ll.style.transform=`translate(${(p.x*.5+.5)*W}px,${(-p.y*.5+.5)*H}px) translate(-50%,-100%)`}}else ll.classList.remove('v');
 if(fx.visible){rings.forEach((r,i)=>{const p=(T*.6+i*.2)%1;r.scale.setScalar(1+p*3);r.material.opacity=(1-p)*.9});dots.forEach(([d,cu,o])=>d.position.copy(cu.getPoint((T*.25+o)%1)))}
 PINS.forEach(p=>{if(!p.n){p.g.visible=false;return}const s=s_(p.n),t=T-p.t0,k=(T*.9)%1;p.g.visible=true;p.g.position.set(s.w.x,s.m.scale.z+(lgaG&&sel===p.n?.75:.05)+6*Math.exp(-t*4.2)*Math.abs(Math.cos(t*6)),s.w.z);p.ring.scale.setScalar(1+k*2.5);p.ring.material.opacity=(1-k)*.8});R.render(sc,cam)}
let MINE=null;try{MINE=localStorage.getItem('mine')}catch(e){}if(!I[MINE])MINE=null;
const okc=new THREE.Color(0x2fbf71),badc=new THREE.Color(0xe5484d),Q={on:false};
function toast(t){const h=$('hint'),o=h.textContent;h.textContent=t;h.style.opacity=1;setTimeout(()=>{h.textContent=o;onScroll()},3200)}
function ban(){const b=$('ban');b.hidden=!MINE;b.textContent=MINE?'Proudly from '+disp(MINE):'';const m=document.querySelector('[data-a=mine]');if(m)m.setAttribute('aria-pressed',!!MINE)}
let AC=null,SND=true;try{SND=localStorage.getItem('snd')!=='0'}catch(e){}
function tone(f,d,t,v,at){if(!SND)return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();const o=AC.createOscillator(),g=AC.createGain(),s=AC.currentTime+(at||0);o.type=t||'sine';o.frequency.setValueAtTime(f,s);g.gain.setValueAtTime(v||.12,s);g.gain.exponentialRampToValueAtTime(.0001,s+d);o.connect(g);g.connect(AC.destination);o.start(s);o.stop(s+d)}catch(e){}}
const SFX={tap(){tone(520,.07,'triangle',.07)},open(){tone(300,.16,'sine',.09);tone(450,.16,'sine',.07,.07)},ok(){[523,659,784].forEach((f,i)=>tone(f,.22,'triangle',.13,i*.08))},bad(){tone(190,.3,'sawtooth',.08);tone(140,.35,'sawtooth',.08,.12)},streak(){[659,784,988,1319].forEach((f,i)=>tone(f,.2,'triangle',.12,i*.07))},win(){[523,659,784,1047,784,1047,1319].forEach((f,i)=>tone(f,.28,'triangle',.13,i*.11))},pin(){tone(880,.1,'sine',.1);tone(660,.25,'sine',.1,.12)}};
const sfx=n=>{try{SFX[n]()}catch(e){}};
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('button'))sfx('tap')});
act.sound=b=>{SND=!SND;try{localStorage.setItem('snd',SND?'1':'0')}catch(e){}b.setAttribute('aria-pressed',SND);if(SND)sfx('ok')};
document.querySelector('[data-a=sound]').setAttribute('aria-pressed',SND);
const fxc=$('fx'),fxx=fxc.getContext('2d');let parts=[],fxr=0;
function confetti(cols,n,y0){if(RM)return;fxc.width=innerWidth;fxc.height=innerHeight;for(let i=0;i<n;i++)parts.push({x:innerWidth/2,y:innerHeight*(y0||.45),vx:(Math.random()-.5)*15,vy:-Math.random()*13-4,r:Math.random()*6,s:5+Math.random()*7,c:cols[i%cols.length],l:1});if(!fxr)fxr=requestAnimationFrame(fxl)}
function fxl(){fxx.clearRect(0,0,fxc.width,fxc.height);parts=parts.filter(p=>p.l>0);parts.forEach(p=>{p.vy+=.35;p.x+=p.vx;p.y+=p.vy;p.r+=.2;p.l-=.011;fxx.save();fxx.globalAlpha=Math.max(0,p.l);fxx.translate(p.x,p.y);fxx.rotate(p.r);fxx.fillStyle=p.c;fxx.fillRect(-p.s/2,-p.s/4,p.s,p.s/2);fxx.restore()});fxr=parts.length?requestAnimationFrame(fxl):0}
const PINS=[];
function mkPin(c){const g=new THREE.Group(),m=new THREE.MeshStandardMaterial({color:c,emissive:c,emissiveIntensity:.5,roughness:.4}),h=new THREE.Mesh(new THREE.SphereGeometry(.22,20,16),m),k=new THREE.Mesh(new THREE.ConeGeometry(.15,.5,16),m),r=new THREE.Mesh(new THREE.RingGeometry(.3,.38,32),new THREE.MeshBasicMaterial({color:c,transparent:true,side:THREE.DoubleSide}));h.position.y=.62;k.rotation.x=Math.PI;k.position.y=.25;r.rotation.x=-Math.PI/2;r.position.y=.02;g.add(h,k,r);g.visible=false;sc.add(g);const p={g,ring:r,n:null,t0:0};PINS.push(p);return p}
const dropPin=(p,n)=>{p.n=n;p.t0=TT;p.g.visible=true};
const homePin=mkPin(0x2fbf71),rvPin=mkPin(0x2fbf71),wrPin=mkPin(0xe5484d);
function showRv(cls,html){const r=$('rv');r.className='rv show '+cls;r.innerHTML=html;clearTimeout(r._t)}
function showHome(n,again){showRv('home',`<b>🇳🇬 ${again?'Welcome back':'Proudly from'} ${disp(n)}!</b><span>${FACT[n][0]}</span><i>${FACT[n][1]}</i>`);$('rv')._t=setTimeout(()=>$('rv').classList.remove('show'),4500)}
function setMine(n){MINE=n;try{n?localStorage.setItem('mine',n):localStorage.removeItem('mine')}catch(e){}ban();if(n){dropPin(homePin,n);sfx('pin');confetti(['#0a7d4f','#ffffff','#f2b84b'],120);showHome(n)}else homePin.n=null;const m=$('mk');if(m)m.setAttribute('aria-pressed',MINE===sel)}
$('ban').onclick=()=>{if(MINE){select(MINE);dropPin(homePin,MINE);sfx('pin')}};
function pkList(f){$('pg').innerHTML=S.filter(s=>disp(s.n).toLowerCase().includes(f)).map(s=>`<button class="btn" data-n="${s.n}">${disp(s.n)}</button>`).join('');$('pg').querySelectorAll('button').forEach(b=>{b.onmouseenter=b.onfocus=()=>{hov=b.dataset.n};b.onmouseleave=b.onblur=()=>{hov=null};b.onclick=()=>{$('pick').hidden=true;hov=null;const n=b.dataset.n;select(n);setTimeout(()=>setMine(n),900)}})}
function openPick(){$('pick').hidden=false;$('pq').value='';pkList('');sfx('open')}
$('px').onclick=()=>{$('pick').hidden=true;hov=null};$('pq').oninput=e=>pkList(e.target.value.toLowerCase());
act.mine=()=>MINE?(select(MINE),dropPin(homePin,MINE),sfx('pin')):openPick();
setTimeout(()=>{if(MINE){dropPin(homePin,MINE);showHome(MINE,true)}},1900);
function shareText(t){if(navigator.share)navigator.share({text:t}).catch(()=>{});else if(navigator.clipboard)navigator.clipboard.writeText(t).then(()=>toast('Copied to clipboard'))}
function mkCard(n){const s=s_(n),d=I[n],z=Z[d.z],c=document.createElement('canvas');c.width=1080;c.height=1350;const x=c.getContext('2d'),g=x.createLinearGradient(0,0,0,1350);g.addColorStop(0,'#16214a');g.addColorStop(1,'#0a1030');x.fillStyle=g;x.fillRect(0,0,1080,1350);
 const pts=(s.d.match(/-?[\d.]+,-?[\d.]+/g)||[]).map(p=>p.split(',').map(Number)),xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]),x0=Math.min(...xs),y0=Math.min(...ys),w=Math.max(...xs)-x0,h=Math.max(...ys)-y0,k=Math.min(780/w,560/h),P=new Path2D(s.d);
 x.save();x.translate(540-(x0+w/2)*k,500-(y0+h/2)*k);x.scale(k,k);x.fillStyle=z[1];x.fill(P);x.lineWidth=2/k;x.strokeStyle='#fff';x.stroke(P);x.restore();
 const F='"Bricolage Grotesque",system-ui,sans-serif',T=(t,y,sz,col,wt)=>{x.font=`${wt} ${sz}px ${F}`;x.fillStyle=col;x.textAlign='center';x.fillText(t,540,y)};
 T('NAIJA IN MOTION',100,34,'#f2b84b',700);T(disp(n),880,96,'#f4efe6',800);T(FACT[n][0]+' · '+z[0]+' zone',944,38,'#f2b84b',600);
 T((d.lo===d.hi?d.lo:d.lo+'–'+d.hi)+' million people (est.)',1015,44,'#f4efe6',600);T('Capital: '+d.cap,1070,36,'#a3aed0',500);
 let l1='',l2='';FACT[n][1].split(' ').forEach(v=>{if(!l2&&(l1+' '+v).length<46)l1+=' '+v;else l2+=' '+v});T(l1.trim(),1135,32,'#f4efe6',500);T(l2.trim(),1175,32,'#f4efe6',500);
 T("Ma'ajo Lawasanjo (@maajolawasanjo)",1255,28,'#a3aed0',500);T('naija-in-motion.vercel.app',1300,28,'#f2b84b',600);return c}
function share(n){const go=()=>mkCard(n).toBlob(async b=>{const f=new File([b],n.toLowerCase().replace(/\s+/g,'-')+'.png',{type:'image/png'});try{if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],text:disp(n)+' on Naija in Motion: https://naija-in-motion.vercel.app'});return}}catch(e){if(e.name==='AbortError')return}const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=f.name;a.click()});document.fonts&&document.fonts.ready?document.fonts.ready.then(go):go()}
const MODES=[[10,0,'Quick 10'],[20,3,'Challenge 20 · 3 lives'],[37,3,'All 37 · 3 lives']];
function qBank(N){return S.map(s=>s.n).sort(()=>Math.random()-.5).slice(0,N).map(n=>{const f=FACT[n],l=f[1].toLowerCase(),r=Math.random();let t='find';
 if(r>.6&&r<=.82)t='cap';else if(r>.82&&r<=.92&&!/peace/i.test(f[0]))t='nick';else if(r>.92&&!l.includes(n.toLowerCase())&&!l.includes(I[n].cap.toLowerCase()))t='fact';return{n,t}})}
function homeCam(){G.th=0;G.ph=.95-pm();G.tgt.set(0,0,0);G.d=hd()}
function qMenu(){const q=$('quiz');q.hidden=false;stage.classList.add('quizing');q.innerHTML='<b>State Quiz</b><span>Pick a mode. Tap the right state on the map.</span><div class="row">'+MODES.map((m,i)=>`<button class="btn" data-m="${i}">${m[2]}</button>`).join('')+'</div>';q.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>quizGo(+b.dataset.m))}
function qHud(){const q=$('quiz');stage.classList.toggle('quizing',Q.on);if(!Q.on){q.hidden=true;return}if(!Q.list){qMenu();return}if(Q.done)return;const t=Q.list[Q.i],d=I[t.n],f=FACT[t.n],sec=(performance.now()-Q.tq)/1000;
 const P={find:`Find <b>${disp(t.n)}</b>`,cap:`Which state has the capital <b>${d.cap}</b>?`,nick:`Which state is called <b>“${f[0]}”</b>?`,fact:`Which state? <em>${f[1]}</em>`}[t.t];
 q.hidden=false;q.innerHTML=`${P}<span>${Q.i+1}/${Q.list.length} · ⭐ ${Q.score} · 🔥 ${Q.streak}${Q.max?' · '+'❤️'.repeat(Q.lives)+'🖤'.repeat(Q.max-Q.lives):''}</span>${sec>7&&!Q.lock?`<span class="ht">Hint: ${Z[d.z][0]} zone</span>`:''}`}
function quizStart(){clear();setLayer('none');Q.on=true;Q.list=null;Q.done=false;Q.rev=Q.wrong=null;clearInterval(Q.tm);$('qb').setAttribute('aria-pressed',true);homeCam();qHud();sfx('open')}
function quizGo(i){const m=MODES[i];Q.m=i;Q.done=false;Q.lock=false;Q.list=qBank(m[0]);Q.max=m[1];Q.lives=m[1];Q.i=0;Q.ok=0;Q.score=0;Q.streak=0;Q.bestS=0;Q.hist=[];Q.rev=Q.wrong=null;Q.t0=Q.tq=performance.now();clearInterval(Q.tm);Q.tm=setInterval(()=>{if(Q.list&&!Q.done)qHud()},500);homeCam();qHud();sfx('open')}
function quizStop(){Q.on=false;Q.list=null;clearInterval(Q.tm);Q.rev=Q.wrong=null;rvPin.n=wrPin.n=null;$('rv').classList.remove('show');qHud();$('qb').setAttribute('aria-pressed',false);homeCam();chapter(Math.max(ci,0))}
act.quiz=()=>Q.on?quizStop():quizStart();
function answer(n){if(!Q.list||Q.lock||Q.done||!n)return;const q=Q.list[Q.i],good=n===q.n,sec=(performance.now()-Q.tq)/1000,f=FACT[q.n];Q.lock=true;Q.rev=q.n;Q.wrong=good?null:n;
 if(good){Q.streak++;Q.bestS=Math.max(Q.bestS,Q.streak);const pts=100+Math.min(150,(Q.streak-1)*25)+Math.max(0,Math.round((5-sec)*10));Q.score+=pts;Q.ok++;Q.hist.push('🟩');
  showRv('good',`<b>✅ Correct! +${pts}</b><span>${disp(q.n)} · ${f[0]}</span><i>${f[1]}${Q.streak>1?' 🔥 '+Q.streak+' in a row':''}</i>`);sfx(Q.streak>=3?'streak':'ok');confetti(['#2fbf71','#ffffff','#f2b84b'],Q.streak>=3?150:70)}
 else{Q.streak=0;Q.hist.push('🟥');if(Q.max)Q.lives--;showRv('bad',`<b>❌ Not quite</b><span>That was ${disp(n)}. It is ${disp(q.n)}.</span><i>${f[0]}: ${f[1]}</i>`);sfx('bad');stage.classList.add('shake');setTimeout(()=>stage.classList.remove('shake'),500)}
 dropPin(rvPin,q.n);if(!good)dropPin(wrPin,n);G.tgt.copy(s_(q.n).w);G.d=Math.max(10,fitW(5));G.ph=.8;qHud();setTimeout(qNext,good?1600:2800)}
function qNext(){if(!Q.on||!Q.list)return;$('rv').classList.remove('show');rvPin.n=wrPin.n=null;Q.rev=Q.wrong=null;Q.lock=false;homeCam();if(++Q.i>=Q.list.length||(Q.max&&Q.lives<=0))qFinish();else{Q.tq=performance.now();qHud()}}
function qFinish(){Q.done=true;clearInterval(Q.tm);const n=Q.hist.length,acc=n?Q.ok/n:0,sec=Math.round((performance.now()-Q.t0)/1000);let best=0;try{best=+localStorage.getItem('nimBest')||0}catch(e){}const nb=Q.score>best;if(nb)try{localStorage.setItem('nimBest',Q.score)}catch(e){}
 const title=acc>=.9?'Naija Legend 🇳🇬':acc>=.7?'Proper Naija Geographer':acc>=.4?'Still Learning, No Wahala':'Try Again, Champ';
 $('quiz').innerHTML=`<b>${title}</b><span>⭐ ${Q.score}${nb?' · New best!':' · Best '+best}</span><span>${Q.ok}/${n} correct · ${sec}s · best streak 🔥 ${Q.bestS}</span><div class="grid">${Q.hist.join('')}</div><div class="row"><button class="btn" id="qs">Share</button><button class="btn" id="qa">Play again</button><button class="btn" id="qm">Modes</button></div>`;
 $('qs').onclick=()=>shareText(`Naija in Motion Quiz 🇳🇬\n${Q.hist.join('')}\n⭐ ${Q.score} · ${Q.ok}/${n} · streak ${Q.bestS}\nBeat me: https://naija-in-motion.vercel.app`);$('qa').onclick=()=>quizGo(Q.m);$('qm').onclick=()=>{Q.list=null;qHud()};sfx(acc>=.5?'win':'bad');if(acc>=.7)confetti(['#2fbf71','#ffffff','#f2b84b','#6a7fd1'],220,.3)}
ban();
chapter(0);onScroll();requestAnimationFrame(frame);
