// Naija in Motion. Copyright (c) 2026 Ma'ajo Lawasanjo (@maajolawasanjo). MIT License.
const $=id=>document.getElementById(id),MAXP=15.5,K=.02,RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const disp=n=>n==='Federal Capital Territory'?'FCT (Abuja)':n,s_=n=>S.find(s=>s.n===n);
const cv=$('cv'),stage=$('stage'),R=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true});R.setPixelRatio(Math.min(devicePixelRatio,2));
const sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(38,1,.1,100);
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
function stateD(s){const b=s.m.geometry.boundingBox;return Math.max(6.5,Math.max(b.max.x-b.min.x,b.max.y-b.min.y)*1.9)}
function view(){if(!sel)return;const a=s_(sel);if(cmpN){const b=s_(cmpN);G.tgt.copy(a.w).add(b.w).multiplyScalar(.5);G.d=Math.max(9,a.w.distanceTo(b.w)*1.5+6);G.ph=.9}else{G.tgt.copy(a.w);G.d=stateD(a);G.ph=.85}}
function unfocus(){lsel=null;view();document.querySelectorAll('[data-l2]').forEach(x=>x.setAttribute('aria-pressed',false));const t=$('lgi');if(t)t.textContent=LGI_DEF}
function setCmp(o){cmpN=o||null;lsel=null;document.querySelectorAll('[data-l2]').forEach(x=>x.setAttribute('aria-pressed',false));const cr=$('cres'),c=$('cmp');if(c)c.value=o||'';if(!o){cr.innerHTML='';view();return}const n=sel,a=I[n],b=I[o];cr.innerHTML=[[n,a],[o,b]].map(([k,v])=>`<div class="cr"><span>${disp(k)}</span><div class="bar"><b style="width:${v.pop/MAXP*100}%"></b></div><em>${v.pop}m</em></div>`).join('')+`<p class="sm">${disp(n)} has about ${(a.pop/b.pop).toFixed(1)} times the people of ${disp(o)} (estimates). The map frames both states. Choose the blank option to clear it.</p>`;view()}
function focusL(n){if(lsel===n)return unfocus();const l=lgaG&&lgaG.arr.find(x=>x.n===n);if(!l)return;lsel=n;G.tgt.set(l.w.x,0,l.w.z);G.d=4.2;G.ph=.75;
 $('lgi').innerHTML=`<b>${n}</b>: about ${l.a.toLocaleString()} km² (approximate). One of ${lgaG.arr.length} LGAs in ${disp(sel)}.`;document.querySelectorAll('[data-l2]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l2===n))}
function select(n){sel=n;cmpN=null;stage.classList.add('zoomed');const s=s_(n),d=I[n],z=Z[d.z],hub=HUB[n],rank=[...S].sort((a,b)=>I[b.n].pop-I[a.n].pop).findIndex(x=>x.n===n)+1;
 const P=$('panel');P.innerHTML=`<button class="x" aria-label="Close and zoom out">×</button><h2>${disp(n)}</h2><p class="zn"><i style="background:${z[1]}"></i>${z[0]} zone</p><div class="big"><span id="num">0</span><small>million people (estimate)</small></div><div class="bar"><b id="bf"></b></div><p class="sm">Ranks ${rank} of 37 by population. The bar compares it with the most populous state.</p><dl><dt>Capital</dt><dd>${d.cap}</dd><dt>Major cities</dt><dd>${d.cities}</dd><dt>Main industries</dt><dd>${d.ind}</dd>${hub?`<dt>Tech scene</dt><dd>${hub}</dd>`:''}</dl><label class="sm">Compare with<br><select id="cmp"><option value="">Choose a state</option>${S.filter(x=>x.n!==n).map(x=>`<option value="${x.n}">${disp(x.n)}</option>`).join('')}</select></label><div id="cres"></div><p class="dl">LGAs (${(LG[n]||[]).length})</p><div class="chips">${(LG[n]||[]).map(l=>`<button data-l2="${l.n}" aria-pressed="false">${l.n}</button>`).join('')}</div><p class="sm" id="lgi">${LGI_DEF}</p>`;
 P.classList.add('open');P.scrollTop=0;P.querySelector('.x').onclick=clear;P.querySelectorAll('[data-l2]').forEach(b=>{b.onmouseenter=()=>lhov=b.dataset.l2;b.onmouseleave=()=>lhov=null;b.onclick=()=>focusL(b.dataset.l2)});
 $('cmp').onchange=e=>setCmp(e.target.value);
 requestAnimationFrame(()=>$('bf').style.width=d.pop/MAXP*100+'%');
 const t0=performance.now();(function c(now){const k=RM?1:Math.min(1,(now-t0)/900);$('num').textContent=(d.pop*(1-Math.pow(1-k,3))).toFixed(1);if(k<1)requestAnimationFrame(c)})(t0);
 lsel=null;view();showLga(n)}
function clear(){if(lgaG){lgaG.g.visible=false;lgaG=null}lsel=lhov=null;sel=null;cmpN=null;stage.classList.remove('zoomed');$('panel').classList.remove('open');G.tgt.set(0,0,0);G.d=17;G.ph=CAM[Math.max(ci,0)][1]}
function stopTour(){clearInterval(tourT);tourT=null;$('bt').setAttribute('aria-pressed',false)}
const act={names(b){showAll=!showAll;b.setAttribute('aria-pressed',showAll)},spin(b){spin=!spin;b.setAttribute('aria-pressed',spin)},zin(){G.d=Math.max(4,G.d*.8)},zout(){G.d=Math.min(30,G.d*1.25)},reset(){stopTour();clear();G.th=0},
 tour(b){if(tourT)return stopTour();let t=0;b.setAttribute('aria-pressed',true);setLayer('tech');const go=()=>select(hubs[t++%hubs.length]);go();tourT=setInterval(go,4500)}};
document.querySelectorAll('[data-a]').forEach(b=>{if(b.dataset.a==='tour')b.id='bt';b.onclick=()=>act[b.dataset.a](b)});
document.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>setLayer(layer===b.dataset.l?'none':b.dataset.l));
const ray=new THREE.Raycaster(),mv=new THREE.Vector2();let drag=null;
function pick(e){const r=cv.getBoundingClientRect();mv.set((e.clientX-r.left)/r.width*2-1,-((e.clientY-r.top)/r.height)*2+1);ray.setFromCamera(mv,cam);if(lgaG){const hl=ray.intersectObjects(lgaG.arr.map(x=>x.m),false)[0];lhov=hl?hl.object.userData.l:null}else lhov=null;const h=ray.intersectObjects(meshes,false)[0];hov=h?h.object.userData.n:null;cv.style.cursor=hov?'pointer':'grab';return hov}
cv.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY,m:0};stopTour()});
cv.addEventListener('pointermove',e=>{if(drag&&e.buttons){const dx=e.clientX-drag.x,dy=e.clientY-drag.y;drag.m+=Math.abs(dx)+Math.abs(dy);drag.x=e.clientX;drag.y=e.clientY;G.th-=dx*.006;G.ph=Math.min(1.5,Math.max(.2,G.ph-dy*.005))}else if(e.pointerType==='mouse')pick(e)});
cv.addEventListener('pointerup',e=>{if(drag&&drag.m<6){const n=pick(e);if(lhov)focusL(lhov);else if(n&&n!==sel)select(n);else if(sel)clear()}drag=null;if(e.pointerType!=='mouse'){hov=null;lhov=null}});
cv.addEventListener('pointerleave',()=>{hov=null;lhov=null});
cv.addEventListener('wheel',e=>{if(e.ctrlKey||sel){e.preventDefault();G.d=Math.min(30,Math.max(4,G.d*Math.exp(e.deltaY*.0015)))}},{passive:false});
addEventListener('keydown',e=>{if(e.key==='Escape'&&sel){if(lsel)unfocus();else if(cmpN)setCmp('');else clear()}});
$('q').addEventListener('change',e=>{const v=e.target.value.trim().toLowerCase(),m=S.find(s=>disp(s.n).toLowerCase()===v||s.n.toLowerCase()===v||(v==='abuja'&&s.n.startsWith('Federal')));if(m){select(m.n);e.target.value='';e.target.blur()}});
const card=$('card');$('dots').innerHTML=CH.map(()=>'<i></i>').join('');
function chapter(i){const c=CH[i];card.classList.add('sw');setTimeout(()=>{$('ct').textContent=c[0];$('cp').textContent=c[1];card.classList.remove('sw')},ci<0?0:220);ci=i;setLayer(c[2]);if(!sel){G.th=CAM[i][0];G.ph=CAM[i][1]}[...$('dots').children].forEach((d,j)=>d.classList.toggle('a',j===i))}
function onScroll(){const st=$('story'),r=st.getBoundingClientRect(),p=Math.min(.999,Math.max(0,-r.top/(st.offsetHeight-innerHeight))),i=Math.floor(p*CH.length);if(i!==ci)chapter(i);$('hint').style.opacity=p<.02&&!sel?1:0}
addEventListener('scroll',onScroll,{passive:true});
const T0=performance.now(),gold=new THREE.Color(0xf2b84b);
function frame(now){requestAnimationFrame(frame);const T=(now-T0)/1000,w=cv.clientWidth,h=cv.clientHeight;if(!w)return;TT=T;dust.rotation.y=T*.02;
 if(w!==W||h!==H){W=w;H=h;R.setSize(w,h,false);cam.aspect=w/h}
 if(spin)G.th+=.004;const e=RM?1:.07;C.th+=(G.th-C.th)*e;C.ph+=(G.ph-C.ph)*e;C.d+=(G.d-C.d)*e;C.tgt.lerp(G.tgt,e);
 const th=C.th+(sel||drag?0:Math.sin(T*.25)*.07);cam.position.set(C.tgt.x+C.d*Math.sin(C.ph)*Math.sin(th),C.tgt.y+C.d*Math.cos(C.ph),C.tgt.z+C.d*Math.sin(C.ph)*Math.cos(th));cam.lookAt(C.tgt);
 const dk=innerWidth>860;VO.x+=((dk?(sel?.17:-.1)*W:0)-VO.x)*.08;VO.y+=((dk?0:(sel?.18*H:0))-VO.y)*.08;cam.setViewOffset(W,H,VO.x,VO.y,W,H);cam.updateMatrixWorld();
 S.forEach(s=>{const k=RM?1:Math.min(1,Math.max(0,(T-.3-s.i*.05)/1)),rise=1-Math.pow(1-k,3),on=s.n===sel||s.n===cmpN;
  s.h+=((((s.n===sel&&lgaG)?.22:s.th+(s.n===sel?.9:0))+(s.n===cmpN?.6:0)+(s.n===hov&&s.n!==sel?.3:0))-s.h)*.12;s.m.scale.z=Math.max(.01,(s.h+(sel?0:Math.sin(T*.9+s.w.x*.45+s.w.z*.3)*.06))*rise);
  s.c.lerp(s.tc,.1);const mt=s.m.material;mt.color.copy(s.c);mt.emissive.copy(gold).multiplyScalar(s.n===hov?.22:on?.12:0);
  s.op+=((sel&&!on?.2:1)-s.op)*.1;mt.opacity=s.op;
  const v=(showAll||s.n===hov||on)&&!(s.n===sel&&lgaG);s.lb.classList.toggle('v',v&&k>.6);
  if(v){const p=s.w.clone();p.y=s.m.scale.z+.12;p.project(cam);s.lb.style.transform=`translate(${(p.x*.5+.5)*W}px,${(-p.y*.5+.5)*H}px) translate(-50%,-100%)`}});
 if(lgaG&&sel){lgaG.g.position.y=s_(sel).m.scale.z+.004;lgaG.arr.forEach(l=>{const k=RM?1:Math.min(1,Math.max(0,(T-lgaT-.3-l.i*.01)/.6)),tg=k>0?(.1+l.t*.55)*(1-Math.pow(1-k,3))+(l.n===lhov?.25:0)+(l.n===lsel?.35:0):0;l.h+=(tg-l.h)*.18;l.m.scale.z=Math.max(.01,l.h);l.m.material.emissive.copy(gold).multiplyScalar(l.n===lhov?.3:l.n===lsel?.2:0)});
 const nm=lhov||lsel,l=nm&&lgaG.arr.find(x=>x.n===nm);ll.classList.toggle('v',!!l);if(l){const p=l.w.clone();p.y=lgaG.g.position.y+l.m.scale.z+.1;p.project(cam);ll.textContent=`${l.n} · about ${l.a.toLocaleString()} km²`;ll.style.transform=`translate(${(p.x*.5+.5)*W}px,${(-p.y*.5+.5)*H}px) translate(-50%,-100%)`}}else ll.classList.remove('v');
 if(fx.visible){rings.forEach((r,i)=>{const p=(T*.6+i*.2)%1;r.scale.setScalar(1+p*3);r.material.opacity=(1-p)*.9});dots.forEach(([d,cu,o])=>d.position.copy(cu.getPoint((T*.25+o)%1)))}
 R.render(sc,cam)}
chapter(0);onScroll();requestAnimationFrame(frame);
