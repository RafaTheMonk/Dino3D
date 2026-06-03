// Barney pixel-art DESENHADO do zero, com RIG PROCEDURAL (esqueleto FK).
// Manuais: canvas pequeno, paleta limitada, 1 luz topo-esq, contorno 1px, sem orfao.
// Cada osso gira na junta (coxa/canela no quadril/joelho, mandibula na dobradica, cauda
// multi-seg com follow-through). Anim = redesenha a pose por frame (silhueta muda).
const sharp = require("sharp");
const fs = require("fs");
const W=72, H=60, SCALE=7;
const OUT="assets/barney-px";

const PAL = {
  0:[0,0,0,0],        // transparente
  1:[36,12,40,255],   // contorno
  2:[120,26,132,255], // roxo escuro (sombra)
  3:[176,42,170,255], // roxo medio (base)
  4:[216,98,208,255], // roxo claro (luz)
  5:[31,140,55,255],  // verde escuro
  6:[74,208,106,255], // verde claro
  7:[245,245,245,255], // branco (dente/highlight)
  8:[26,26,26,255],   // olho/boca
  9:[242,193,46,255], // amarelo unha
  10:[200,150,20,255],// unha sombra
};
const g = () => Array.from({length:H},()=>new Uint8Array(W));
const inb=(x,y)=>x>=0&&y>=0&&x<W&&y<H;
const D=Math.PI/180, R=Math.round;
const vec=(a,l)=>[Math.cos(a*D)*l, Math.sin(a*D)*l];     // y p/ baixo, 0=dir, 90=baixo

function disc(G,cx,cy,rx,ry,v){ for(let y=0;y<H;y++)for(let x=0;x<W;x++){ const dx=(x-cx)/rx,dy=(y-cy)/ry; if(dx*dx+dy*dy<=1) G[y][x]=v; } }
function seg(G,x0,y0,x1,y1,r,v){ const minx=Math.max(0,Math.floor(Math.min(x0,x1)-r)),maxx=Math.min(W-1,Math.ceil(Math.max(x0,x1)+r));
  const miny=Math.max(0,Math.floor(Math.min(y0,y1)-r)),maxy=Math.min(H-1,Math.ceil(Math.max(y0,y1)+r));
  for(let y=miny;y<=maxy;y++)for(let x=minx;x<=maxx;x++){ const dx=x1-x0,dy=y1-y0,L2=dx*dx+dy*dy; let t=L2?((x-x0)*dx+(y-y0)*dy)/L2:0; t=Math.max(0,Math.min(1,t));
    const px=x0+t*dx,py=y0+t*dy; if(Math.hypot(x-px,y-py)<=r) G[y][x]=v; } }
function tri(G,ax,ay,bx,by,cx,cy,v){ const s=(px,py,qx,qy,rx,ry)=>(qx-px)*(ry-py)-(qy-py)*(rx-px);
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){ const d1=s(x,y,ax,ay,bx,by),d2=s(x,y,bx,by,cx,cy),d3=s(x,y,cx,cy,ax,ay);
    if(!(((d1<0)||(d2<0)||(d3<0))&&((d1>0)||(d2>0)||(d3>0)))) G[y][x]=v; } }
// osso: desenha capsula da junta no angulo, retorna ponta. taper opcional (r0->r1).
function bone(G,x,y,ang,len,r0,r1,v){ const [dx,dy]=vec(ang,len), ex=x+dx,ey=y+dy;
  const n=Math.max(2,R(len)); for(let i=0;i<=n;i++){ const t=i/n, px=x+dx*t, py=y+dy*t, r=r0+(r1-r0)*t; seg(G,px,py,px,py,r,v); }
  return [ex,ey]; }

// sombra: 1 luz topo-esq, rim claro cima/esq e escuro baixo/dir + meio-tom por gradiente
function isShade(v,b){ return (b===3&&(v===2||v===4))||(b===6&&v===5); }
function shade(G,b,light,dark){ const is=(x,y)=>inb(x,y)&&(G[y][x]===b||isShade(G[y][x],b));
  const ramp=(x,y,dx,dy)=>{ let d=0; while(d<3&&is(x+dx*(d+1),y+dy*(d+1))) d++; return d; };
  const src=G.map(r=>r.slice());
  for(let y=0;y<H;y++)for(let x=0;x<W;x++) if(src[y][x]===b){ const up=ramp(x,y,0,-1),lf=ramp(x,y,-1,0),dn=ramp(x,y,0,1),rt=ramp(x,y,1,0);
    if(up===0||lf===0) G[y][x]=light; else if(dn===0||rt===0) G[y][x]=dark;
    else if((up+lf)-(dn+rt)>=2) G[y][x]=light; else if((dn+rt)-(up+lf)>=2) G[y][x]=dark; } }
function outline(G){ const O=G.map(r=>r.slice());
  for(let y=0;y<H;y++)for(let x=0;x<W;x++) if(G[y][x]===0){ let near=false;
    for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){ const nx=x+dx,ny=y+dy; if(inb(nx,ny)&&G[ny][nx]>1) near=true; }
    if(near) O[y][x]=1; } return O; }

// ===== ESQUELETO (pivos base) =====
const HIP=[27,37], SHO=[40,27], NECK=[47,21];
function perna(G,hip,thighA,shinA,v){
  const knee=bone(G,hip[0],hip[1],thighA,7,4.2,3.2,v);      // coxa (grossa)
  const foot=bone(G,knee[0],knee[1],shinA,7,3.2,2.4,v);     // canela
  return foot;
}
function pe(G,foot,dir){ // pe + 3 garras amarelas
  const fy=R(foot[1]);
  seg(G,foot[0],fy,foot[0]+3*dir,fy,2.2,3);
  for(let i=0;i<3;i++){ const fx=R(foot[0]-1+i*2*dir); if(inb(fx,fy+2))G[fy+2][fx]=9; if(inb(fx,fy+3))G[fy+3][fx]=10; } }

function frame(p={}){
  const { lean=0, headA=0, jaw=0, tailSway=0, armA=0,
          fThigh=92, fShin=92, bThigh=92, bShin=92 } = p;
  let G=g();
  const rot=(pt,o,a)=>{ const dx=pt[0]-o[0],dy=pt[1]-o[1],c=Math.cos(a*D),s=Math.sin(a*D); return [o[0]+dx*c-dy*s,o[1]+dx*s+dy*c]; };
  const sho=rot(SHO,HIP,lean), neck=rot(NECK,HIP,lean);

  // 1) cauda multi-seg (atras) - follow-through: sway acumula no tip
  let tx=HIP[0]-2,ty=HIP[1]-2,ta=183;
  for(let i=0;i<4;i++){ ta += tailSway*(i+1)*0.6 - 2; const e=bone(G,tx,ty,ta,6-i*0.6,4-i*0.9,3-i*0.8,3); tx=e[0];ty=e[1]; }
  // 2) perna tras (escura, mais atras)
  const bHip=[HIP[0]+2,HIP[1]+3]; const bFoot=perna(G,bHip,bThigh,bShin,2);
  // 3) corpo + quadril + pescoco + cabeca
  disc(G,HIP[0]+5,HIP[1]+2,9,8,3);                         // massa do quadril (ancora pernas)
  disc(G,HIP[0]+4,HIP[1]-3,12,13,3);                       // tronco
  bone(G,HIP[0]+4,HIP[1]-3,Math.atan2(neck[1]-(HIP[1]-3),neck[0]-(HIP[0]+4))/D,12,8,5,3); // peito->pescoco
  const head=[neck[0]+ (headA?0:0), neck[1]];
  const hc=rot([NECK[0]+4,NECK[1]-3],neck,headA);          // centro da cabeca
  disc(G,hc[0],hc[1],10,9,3);                              // cranio
  const snoutBase=rot([NECK[0]+8,NECK[1]+1],neck,headA), snoutTip=rot([NECK[0]+19,NECK[1]+2],neck,headA);
  bone(G,snoutBase[0],snoutBase[1],Math.atan2(snoutTip[1]-snoutBase[1],snoutTip[0]-snoutBase[0])/D,Math.hypot(snoutTip[0]-snoutBase[0],snoutTip[1]-snoutBase[1]),6,4.5,3); // focinho
  // 4) perna frente (mais a frente, afastada da de tras)
  const fHip=[HIP[0]+12,HIP[1]+2]; const fFoot=perna(G,fHip,fThigh,fShin,3);
  // 5) barriga verde
  disc(G,HIP[0]+7,HIP[1]+1,6.5,9,6);
  // 6) bracinho (frente)
  const armRoot=rot([SHO[0]+2,SHO[1]+3],HIP,lean); const hand=bone(G,armRoot[0],armRoot[1],60+armA,7,2.4,1.6,3);
  for(let i=-1;i<=1;i++){ const fx=R(hand[0]+i),fy=R(hand[1]+1+Math.abs(i)); if(inb(fx,fy))G[fy][fx]=3; } // 3 dedos

  // sombra (antes dos detalhes nao-sombreaveis)
  shade(G,3,4,2); shade(G,6,6,5);
  pe(G,fFoot,1); pe(G,bFoot,1);

  // 7) MANDIBULA (dobradica) - abre p/ baixo conforme jaw(0..1)
  const jawPiv=rot([NECK[0]+9,NECK[1]+4],neck,headA);
  const jl=bone(G,jawPiv[0],jawPiv[1],8+jaw*30+headA, 11, 3.5,2.2, 3);
  // boca interna escura entre cranio e mandibula
  if(jaw>0.05){ const m=rot([NECK[0]+13,NECK[1]+3],neck,headA); disc(G,m[0],m[1]+jaw*3,4,2+jaw*3,8); }
  // dentes (cranio em cima, mandibula embaixo)
  for(let i=0;i<4;i++){ const u=rot([NECK[0]+10+i*2.4,NECK[1]+4],neck,headA); if(inb(R(u[0]),R(u[1])))G[R(u[1])][R(u[0])]=7;
    const dx=jawPiv[0]+Math.cos((8+jaw*30+headA)*D)*(3+i*2.4), dy=jawPiv[1]+Math.sin((8+jaw*30+headA)*D)*(3+i*2.4); if(inb(R(dx),R(dy)))G[R(dy)][R(dx)]=7; }
  // 8) olho + brilho + sobrancelha + narina
  const eye=rot([NECK[0]+5,NECK[1]-2],neck,headA);
  if(inb(R(eye[0]),R(eye[1]))){ G[R(eye[1])][R(eye[0])]=8; if(inb(R(eye[0])+1,R(eye[1])))G[R(eye[1])][R(eye[0])+1]=8; if(inb(R(eye[0]),R(eye[1])-1))G[R(eye[1])-1][R(eye[0])]=7; }
  const brow=rot([NECK[0]+4,NECK[1]-4],neck,headA); for(let i=0;i<4;i++){ const bx=R(brow[0]+i),by=R(brow[1]); if(inb(bx,by))G[by][bx]=1; }
  const nos=rot([NECK[0]+18,NECK[1]+1],neck,headA); if(inb(R(nos[0]),R(nos[1])))G[R(nos[1])][R(nos[0])]=1;

  return outline(G);
}

function render(G){ const buf=Buffer.alloc(W*H*4);
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){ const c=PAL[G[y][x]]||PAL[0]; const i=(y*W+x)*4; buf[i]=c[0];buf[i+1]=c[1];buf[i+2]=c[2];buf[i+3]=c[3]; }
  return sharp(buf,{raw:{width:W,height:H,channels:4}}).resize(W*SCALE,H*SCALE,{kernel:"nearest"}).png();
}

const TAU=Math.PI*2;
const ANIMS = {
  Idle: { n:6, pose:(p)=>({ tailSway:1.5*Math.sin(p*TAU), headA:1.2*Math.sin((p-0.1)*TAU),
    jaw:0, fThigh:80, fShin:98, bThigh:104, bShin:84, armA:4*Math.sin(p*TAU) }) },
  Run:  { n:8, pose:(p)=>{ const s=Math.sin(p*TAU), s2=Math.sin(p*TAU+Math.PI);
    return { lean:6+2*s, tailSway:2*s, headA:3*Math.abs(s),
      fThigh:92+22*s, fShin:90+(s<0?25*-s:0), bThigh:92+22*s2, bShin:90+(s2<0?25*-s2:0),
      jaw:0.12, armA:10*s }; } },
  Attack:{ n:6, pose:(p)=>{ const K=[0,-7,12,16,8,2], J=[0,0.1,0.9,1,0.6,0.2], i=Math.min(5,Math.floor(p*6));
    return { lean:K[i]*0.5, headA:K[i]*0.6, jaw:J[i], tailSway:-K[i]*0.2,
      fThigh:92+K[i], bThigh:92-K[i], armA:K[i] }; } },
};

(async()=>{
  fs.mkdirSync(OUT,{recursive:true});
  for(const [nome,def] of Object.entries(ANIMS)){
    for(let i=0;i<def.n;i++) await render(frame(def.pose(i/def.n))).toFile(`${OUT}/${nome} (${i+1}).png`);
    console.log(nome, def.n, "frames");
  }
  await render(frame({})).toFile(OUT+"/_preview.png");
})();
