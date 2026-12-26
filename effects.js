{
const $=s=>document.querySelector(s), still=matchMedia('(prefers-reduced-motion:reduce)').matches;
$('h1').innerHTML=['AKASH','SHAH'].map(w=>'<b aria-hidden="true">'+[...w].map(c=>`<span>${c}</span>`).join('')+'</b>').join('');
$('#intro').textContent=INTRO;$('#cv').href=CV_LINK;
$('#wins .in').innerHTML=WINS.map(([n,t,d])=>`<div><strong>${n}</strong><h2>${t}</h2><p>${d}</p></div>`).join('');
$('#list').innerHTML=PROJECTS.map(([n,t,d])=>`<article><strong>${n}</strong><h3>${t}</h3><p>${d}</p></article>`).join('');
for(const [id,rows] of [['#skills',SKILLS],['#history',HISTORY]])$(id).innerHTML=rows.map(([t,d])=>`<dt>${t}</dt><dd>${d}</dd>`).join('');

let W,H,dpr;
const A=$('#ascii'),a=A.getContext('2d'),P=$('#parts'),p=P.getContext('2d');
const fit=()=>{W=document.documentElement.clientWidth;H=innerHeight;dpr=Math.min(devicePixelRatio||1,2);
  for(const c of [A,P]){c.width=W*dpr;c.height=H*dpr;c.style.width=W+'px';c.style.height=H+'px'}
  a.setTransform(dpr,0,0,dpr,0,0);p.setTransform(dpr,0,0,dpr,0,0)};
fit();

/* ASCII robot arms, two-link inverse kinematics */
a.font='700 14px ui-monospace,Menlo,Consolas,monospace';
const CW=a.measureText('=').width||8.4,CH=15,mouse={x:null,y:null,t:0};
const arms=[{x:.80,s:1,k:0},{x:.36,s:.6,k:2.1},{x:.03,s:.72,k:4.4}].map(o=>({...o,tx:0,ty:0,on:0}));
const seg=(x,y,q)=>{const dx=q[2]-q[0],dy=q[3]-q[1],t=Math.max(0,Math.min(1,((x-q[0])*dx+(y-q[1])*dy)/(dx*dx+dy*dy||1)));return Math.hypot(x-q[0]-t*dx,y-q[1]-t*dy)};
const drawArms=t=>{
  a.clearRect(0,0,W,H);a.font='700 14px ui-monospace,Menlo,Consolas,monospace';a.textBaseline='top';
  const unit=Math.min(H*.42,W*.5,380),cols=Math.ceil(W/CW),rows=Math.ceil(H/CH);
  const g1=[],g2=[];for(let r=0;r<rows;r++){g1.push(Array(cols).fill(' '));g2.push(Array(cols).fill(' '))}
  for(const m of arms){
    const L=unit*m.s,bx=m.x*W,by=H-L*.16,w=L*.105;
    const follow=mouse.x!==null&&t-mouse.t<3500;
    let gx=bx+Math.sin(t/2300+m.k)*L*1.05-L*.35*(m.x>.5?1:-1),gy=by-L*(.95+.5*Math.sin(t/1700+m.k*2));
    if(follow){gx=mouse.x;gy=mouse.y}
    if(!m.on){m.tx=gx;m.ty=gy;m.on=1}
    m.tx+=(gx-m.tx)*.09;m.ty+=(gy-m.ty)*.09;
    let dx=m.tx-bx,dy=Math.min(m.ty,by-10)-by,d=Math.hypot(dx,dy)||1;const c=Math.max(L*.35,Math.min(L*1.88,d));dx*=c/d;dy*=c/d;d=c;
    const an=Math.atan2(dy,dx),e=Math.acos(Math.max(-1,Math.min(1,d/(2*L)))),side=dx<0?1:-1,a1=an+e*side;
    const ex=bx+Math.cos(a1)*L,ey=by+Math.sin(a1)*L,hx=bx+dx,hy=by+dy,a2=Math.atan2(hy-ey,hx-ex);
    const open=.32+.2*Math.sin(t/600+m.k),f=L*.24,n=a2+Math.PI/2,q=w*(.8+open);
    const links=[[bx,by,ex,ey,w],[ex,ey,hx,hy,w*.78]],
      claws=[1,-1].map(s=>{const x=hx+Math.cos(n)*q*s,y=hy+Math.sin(n)*q*s;return[x,y,x+Math.cos(a2)*f,y+Math.sin(a2)*f,w*.3]});
    claws.push([hx+Math.cos(n)*q,hy+Math.sin(n)*q,hx-Math.cos(n)*q,hy-Math.sin(n)*q,w*.3]);
    const joints=[[bx,by,w*1.5],[ex,ey,w*1.3],[hx,hy,w]];
    const R=L*2.35,c0=Math.max(0,Math.floor((bx-R)/CW)),c1=Math.min(cols,Math.ceil((bx+R)/CW));
    for(let r=0;r<rows;r++)for(let k=c0;k<c1;k++){const x=k*CW+4,y=r*CH+7;let hit='';
      for(const j of joints){const s=Math.hypot(x-j[0],y-j[1])/j[2];if(s<1){hit=s<.35?'O':s<.7?'@':'%';break}}
      if(hit){g2[r][k]=hit;continue}
      for(const l of claws)if(seg(x,y,l)<l[4]+3){g2[r][k]='#';hit=1;break}
      if(hit)continue;
      for(const l of links){const s=seg(x,y,l)/l[4];if(s<1){g1[r][k]=s<.4?'+':s<.75?'=':':';break}}
      if(y>by+w*.6&&Math.abs(x-bx)<w*1.9)g1[r][k]='H';
    }}
  /* conveyor */
  const r=rows-2;if(r>0)for(let k=0;k<cols;k++){const u=((k-Math.floor(t/140))%26+26)%26;g1[r][k]=((k-Math.floor(t/140))%4+4)%4?'=':'o';if(u<7&&r>3){g2[r-1][k]=u%6?'_':'|';g2[r-2][k]=u%6?' ':'|';g2[r-3][k]=u%6?'_':' '}}
  a.fillStyle='#5b78ff';g1.forEach((s,i)=>a.fillText(s.join(''),0,i*CH));
  a.fillStyle='#90a7ff';g2.forEach((s,i)=>a.fillText(s.join(''),0,i*CH));
};
/* parts */
const M=window.Matter;let step=()=>{},drop=()=>{};
if(M){
  const {Engine,Bodies,Body,Composite,Constraint,Query}=M,E=Engine.create({enableSleeping:false});E.gravity.y=GRAVITY;const world=E.world;
  let walls=[],items=[],grab=null;
  const build=()=>{Composite.remove(world,walls);const o={isStatic:true,friction:.6,restitution:.35};
    walls=[Bodies.rectangle(W/2,H+60,W+800,120,o),Bodies.rectangle(-60,H/2-1500,120,H+4000,o),Bodies.rectangle(W+60,H/2-1500,120,H+4000,o)];Composite.add(world,walls)};
  build();
  let letters=[];
  const solids=()=>{Composite.remove(world,letters.map(l=>l.b));letters=[...document.querySelectorAll('h1 span')].map(el=>{const r=el.getBoundingClientRect(),h=r.height*.80;
      return{el,b:Bodies.rectangle(r.left+r.width/2,r.top+r.height/2,r.width*.88,h,{isStatic:true,friction:.5,restitution:.45})}});Composite.add(world,letters.map(l=>l.b))};
  const place=()=>{for(const l of letters){const r=l.el.getBoundingClientRect();Body.setPosition(l.b,{x:r.left+r.width/2,y:r.top+r.height/2})}};
  const disc=(r,c)=>{p.fillStyle=c;p.beginPath();p.arc(0,0,r,0,7);p.fill()},box=(w,h,c,r=3)=>{p.fillStyle=c;p.beginPath();p.roundRect(-w/2,-h/2,w,h,r);p.fill()};
  const K={
    gear:{make:(x,y,s)=>Bodies.circle(x,y,25*s),draw(s,c){p.fillStyle=c;for(let i=0;i<9;i++){p.save();p.rotate(i*Math.PI*2/9);p.fillRect(-5*s,-27*s,10*s,12*s);p.restore()}disc(21*s,c);disc(13*s,'rgba(0,0,0,.22)');disc(7*s,'#0c1645')}},
    bearing:{make:(x,y,s)=>Bodies.circle(x,y,20*s),draw(s){disc(20*s,'#e6ebf7');disc(15*s,'#7d89a8');for(let i=0;i<8;i++){const q=i*Math.PI/4;p.save();p.translate(Math.cos(q)*12*s,Math.sin(q)*12*s);disc(3.6*s,'#fff');p.restore()}disc(8*s,'#e6ebf7');disc(5*s,'#0c1645')}},
    nut:{make:(x,y,s)=>Bodies.polygon(x,y,6,20*s),draw(s,c,b){p.fillStyle='#cdd6ea';p.beginPath();b.vertices.forEach((v,i)=>{const dx=v.x-b.position.x,dy=v.y-b.position.y,q=-b.angle;p[i?'lineTo':'moveTo'](dx*Math.cos(q)-dy*Math.sin(q),dx*Math.sin(q)+dy*Math.cos(q))});p.fill();disc(13*s,'#a3afca');disc(9*s,'#0c1645')}},
    bolt:{make:(x,y,s)=>Bodies.rectangle(x,y,20*s,56*s),draw(s){p.fillStyle='#b7c2da';p.fillRect(-6*s,-14*s,12*s,42*s);p.fillStyle='#7d89a8';for(let i=0;i<7;i++)p.fillRect(-6*s,(-4+i*4.6)*s,12*s,1.8*s);p.save();p.translate(0,-20*s);box(20*s,14*s,'#eef2fb');p.fillStyle='#b7c2da';p.fillRect(-3*s,-7*s,6*s,14*s);p.restore()}},
    chip:{make:(x,y,s)=>Bodies.rectangle(x,y,50*s,34*s),draw(s){p.fillStyle='#dfe6f5';for(let i=0;i<5;i++){p.fillRect((-20+i*9)*s,-17*s,4*s,34*s)}box(50*s,24*s,'#10183c');p.save();p.translate(-18*s,-5*s);disc(2.6*s,'#dfe6f5');p.restore();p.fillStyle='#8fa2ff';p.fillRect(-8*s,-1*s,26*s,2.5*s)}},
    servo:{make:(x,y,s)=>Bodies.rectangle(x,y,46*s,38*s),draw(s,c){p.fillStyle=c;p.fillRect(-23*s,-6*s,46*s,6*s);p.save();p.translate(0,3*s);box(34*s,32*s,c);p.restore();p.save();p.translate(7*s,-14*s);disc(6*s,'#fff');p.restore();p.fillStyle='rgba(0,0,0,.22)';p.fillRect(-17*s,7*s,34*s,5*s)}},
    parcel:{make:(x,y,s)=>Bodies.rectangle(x,y,44*s,44*s),draw(s){box(44*s,44*s,'#d79a5b');p.fillStyle='#b67a3f';p.fillRect(-22*s,12*s,44*s,10*s);p.fillStyle='#f3d2a4';p.fillRect(-5*s,-22*s,10*s,44*s)}}
  },names=Object.keys(K),hues=['#ff6a3d','#ffffff','#ffcf3f','#58d6c0'];
  let turn=Math.floor(Math.random()*7);
  drop=(x,y,n=1)=>{for(let i=0;i<n;i++){const k=names[turn++%names.length],s=(W<600?.8:1.05)*(.85+Math.random()*.4),b=K[k].make(Math.max(30,Math.min(W-30,x+(Math.random()-.5)*50*n)),y-i*30,s);
      b.restitution=BOUNCE;b.friction=.35;b.frictionAir=.008;Body.setDensity(b,.0016);Body.setAngle(b,Math.random()*6);Body.setVelocity(b,{x:(Math.random()-.5)*7,y:-4-Math.random()*4});Body.setAngularVelocity(b,(Math.random()-.5)*.3);
      b.art={k,s,c:hues[Math.floor(Math.random()*4)]};items.push(b);Composite.add(world,b)}
    while(items.length>MOST_ON_SCREEN)Composite.remove(world,items.shift())};
  step=dt=>{place();Engine.update(E,Math.min(dt,18));
    items=items.filter(b=>{if(b.position.y>H+300||b.position.y<-3500){Composite.remove(world,b);return false}return true});
    p.clearRect(0,0,W,H);for(const b of items){p.save();p.translate(b.position.x,b.position.y);p.rotate(b.angle);K[b.art.k].draw(b.art.s,b.art.c,b);p.restore()}};
  const free=e=>!e.target.closest('a,button');
  let last=0,combo=1;const down=new Map();
  const tap=e=>{const n=performance.now();combo=n-last<450?Math.min(MOST_PER_TAP,combo+PARTS_PER_TAP):PARTS_PER_TAP;last=n;drop(e.clientX,e.clientY,combo)};
  /* mouse: drop on press, or pick up a part. finger: drop on lift, so scrolling still works */
  addEventListener('pointerdown',e=>{if(!free(e)||e.button)return;
    if(e.pointerType==='mouse'){const b=Query.point(items,{x:e.clientX,y:e.clientY})[0];if(!b){tap(e);return}
      grab=Constraint.create({pointA:{x:e.clientX,y:e.clientY},bodyB:b,pointB:{x:e.clientX-b.position.x,y:e.clientY-b.position.y},stiffness:.12,damping:.08,length:0});Composite.add(world,grab)}
    down.set(e.pointerId,[e.clientX,e.clientY])});
  addEventListener('pointermove',e=>{if(grab)grab.pointA={x:e.clientX,y:e.clientY}});
  const letGo=()=>{if(grab){Composite.remove(world,grab);grab=null}};
  addEventListener('pointerup',e=>{letGo();const d=down.get(e.pointerId);down.delete(e.pointerId);if(d&&Math.hypot(e.clientX-d[0],e.clientY-d[1])<14)tap(e)});
  addEventListener('pointercancel',e=>{letGo();down.delete(e.pointerId)});addEventListener('blur',letGo);
  addEventListener('mousedown',e=>{if(free(e)&&(grab||e.detail>1))e.preventDefault()});
  $('#clear').onclick=()=>{Composite.remove(world,items);items=[]};
  let sy=scrollY;addEventListener('scroll',()=>{const d=scrollY-sy;sy=scrollY;const v=Math.max(-9,Math.min(9,-d*.12));for(const b of items)Body.setVelocity(b,{x:b.velocity.x+(Math.random()-.5)*Math.abs(v)*.4,y:b.velocity.y+v*.5})},{passive:true});
  addEventListener('resize',()=>{fit();build();solids()});
  solids();document.fonts?.ready.then(solids);
  if(!still){let i=0;const q=setInterval(()=>{drop(W*(.15+Math.random()*.7),-40);if(++i>13)clearInterval(q)},170)}
}else{addEventListener('resize',fit);$('#clear').hidden=true;$('.hint').hidden=true}

addEventListener('pointermove',e=>{mouse.x=e.clientX;mouse.y=e.clientY;mouse.t=performance.now()},{passive:true});
addEventListener('click',e=>{mouse.x=e.clientX;mouse.y=e.clientY;mouse.t=performance.now()});
let prev=performance.now(),slow=0;
const loop=t=>{const dt=t-prev;prev=t;step(dt||16);if(!still&&t-slow>60){slow=t;drawArms(t)}requestAnimationFrame(loop)};
drawArms(1200);requestAnimationFrame(loop);
if(still)addEventListener('resize',()=>drawArms(1200));
}
