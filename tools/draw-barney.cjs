// Desenha Barney pixel-art DO ZERO (side-view T-rex) por primitivas, e anima por frame.
// Regras: canvas pequeno, paleta limitada, 1 luz, contorno 1px, sem orfao.
const sharp = require("sharp");
const fs = require("fs");
const W=60, H=52, SCALE=8;
const OUT="assets/barney-px";

// paleta index -> rgba
const PAL = {
  0:[0,0,0,0],        // transparente
  1:[36,12,40,255],   // contorno (roxo quase preto)
  2:[122,28,134,255], // roxo escuro (sombra)
  3:[176,42,170,255], // roxo medio (base)
  4:[214,95,206,255], // roxo claro (luz)
  5:[31,140,55,255],  // verde escuro
  6:[74,208,106,255], // verde claro
  7:[245,245,245,255],// branco (dente/highlight)
  8:[26,26,26,255],   // olho
  9:[242,193,46,255], // amarelo unha
};
const g = () => Array.from({length:H},()=>new Uint8Array(W)); // grid de indices

const inb=(x,y)=>x>=0&&y>=0&&x<W&&y<H;
function disc(G,cx,cy,rx,ry,v){ for(let y=0;y<H;y++)for(let x=0;x<W;x++){ const dx=(x-cx)/rx,dy=(y-cy)/ry; if(dx*dx+dy*dy<=1) G[y][x]=v; } }
function capsule(G,x0,y0,x1,y1,r,v){ for(let y=0;y<H;y++)for(let x=0;x<W;x++){
  const dx=x1-x0,dy=y1-y0, L2=dx*dx+dy*dy; let t=L2?((x-x0)*dx+(y-y0)*dy)/L2:0; t=Math.max(0,Math.min(1,t));
  const px=x0+t*dx,py=y0+t*dy, d=Math.hypot(x-px,y-py); if(d<=r) G[y][x]=v; } }
function tri(G,ax,ay,bx,by,cx,cy,v){ const s=(px,py,qx,qy,rx,ry)=>(qx-px)*(ry-py)-(qy-py)*(rx-px);
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){ const d1=s(x,y,ax,ay,bx,by),d2=s(x,y,bx,by,cx,cy),d3=s(x,y,cx,cy,ax,ay);
    const neg=(d1<0)||(d2<0)||(d3<0), pos=(d1>0)||(d2>0)||(d3>0); if(!(neg&&pos)) G[y][x]=v; } }

// sombreamento: 1 luz topo-ESQUERDA. mede borda perto em cima/esq (luz) vs baixo/dir (sombra)
function isShade(v,body){ return (body===3&&(v===2||v===4))||(body===6&&v===5); }
function shade(G, body, light, dark){
  const is=(x,y)=> inb(x,y)&&(G[y][x]===body||isShade(G[y][x],body));
  const ramp=(x,y,dx,dy)=>{ let d=0; while(d<3 && is(x+dx*(d+1),y+dy*(d+1))) d++; return d; };
  const src=G.map(r=>r.slice());
  for(let y=0;y<H;y++)for(let x=0;x<W;x++) if(src[y][x]===body){
    const up=ramp(x,y,0,-1), lf=ramp(x,y,-1,0), dn=ramp(x,y,0,1), rt=ramp(x,y,1,0);
    if(up===0 || lf===0) G[y][x]=light;            // rim de luz na borda cima/esq
    else if(dn===0 || rt===0) G[y][x]=dark;        // rim de sombra baixo/dir
    else if((up+lf)-(dn+rt) >= 2) G[y][x]=light;
    else if((dn+rt)-(up+lf) >= 2) G[y][x]=dark;
  }
}

function outline(G){ const O=G.map(r=>r.slice());
  for(let y=0;y<H;y++)for(let x=0;x<W;x++) if(G[y][x]===0){
    let near=false; for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){ const nx=x+dx,ny=y+dy; if(inb(nx,ny)&&G[ny][nx]!==0&&G[ny][nx]!==1) near=true; }
    if(near) O[y][x]=1; }
  return O;
}

// desenha 1 frame. params anima: legBack/legFront offset, mouth(0..1), tailY, lean
function frame(p={}){
  const { lf=0, lb=0, mouth=0, tail=0, headY=0 } = p;
  let G=g();
  // cauda (triangulo) esquerda
  tri(G, 4,26+tail, 22,22+tail, 22,34, 3);
  capsule(G, 20,28, 30,30, 6, 3);            // base cauda->corpo
  // pernas (capsulas) - desenha antes do corpo p/ ficar atras
  capsule(G, 28+lb, 40, 27+lb, 50, 4, 2);    // perna tras (mais escura)
  // corpo
  disc(G, 32,30, 14,15, 3);
  // perna frente (na frente do corpo)
  capsule(G, 38+lf, 41, 39+lf, 50, 4.2, 3);
  // pescoco + cabeca
  capsule(G, 36,20, 44,14+headY, 9, 3);
  disc(G, 45,14+headY, 11,10, 3);
  // focinho
  capsule(G, 46,16+headY, 58,17+headY, 6, 3);
  // barriga verde
  disc(G, 37,34, 7,10, 6);
  // sombra
  shade(G,3,4,2); shade(G,6,6,5);
  // unhas amarelas (pes)
  for(const lx of [27+lb,39+lf]) for(let x=lx-3;x<=lx+3;x++){ if(inb(x,50)) G[50][x]=9; if(inb(x,51))G[51][x]=9; }
  // boca: linha escura, abre conforme mouth
  const my=20+headY, mo=Math.round(mouth*5);
  for(let x=47;x<=58;x++){ if(inb(x,my))G[my][x]=1; for(let k=1;k<=mo;k++) if(inb(x,my+k)&&G[my+k][x]!==0)G[my+k][x]=8; }
  // dentes brancos
  for(let x=48;x<=57;x+=3){ if(inb(x,my+1))G[my+1][x]=7; if(mo>0&&inb(x,my+mo))G[my+mo][x]=7; }
  // olho
  if(inb(50,11+headY)){ G[11+headY][50]=8; if(inb(49,10+headY))G[10+headY][49]=7; }
  // contorno por ultimo
  G=outline(G);
  return G;
}

function render(G){ const buf=Buffer.alloc(W*H*4);
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){ const c=PAL[G[y][x]]; const i=(y*W+x)*4; buf[i]=c[0];buf[i+1]=c[1];buf[i+2]=c[2];buf[i+3]=c[3]; }
  return sharp(buf,{raw:{width:W,height:H,channels:4}}).resize(W*SCALE,H*SCALE,{kernel:"nearest"}).png();
}

// anims: cada frame redesenhado (pernas/boca/cauda mudam = animacao real)
const TAU=Math.PI*2, R=Math.round;
const ANIMS = {
  Idle: { n:4, pose:(p)=>({ tail:R(Math.sin(p*TAU)), headY:R(0.5-0.5*Math.cos(p*TAU)), mouth:0 }) },
  Run:  { n:6, pose:(p)=>({ lf:R(3*Math.sin(p*TAU)), lb:R(3*Math.sin(p*TAU+Math.PI)),
                            headY:R(Math.abs(Math.sin(p*TAU))), tail:-1, mouth:0.15 }) },
  Attack:{ n:5, pose:(p)=>{ const k=[0,-0.4,1,0.8,0.2]; const m=[0,0.1,1,0.9,0.3];
            const i=Math.min(4,Math.floor(p*5)); return { mouth:m[i], headY:R(k[i]*2), lf:R(k[i]*2), tail:R(-k[i]) }; } },
};

(async()=>{
  fs.mkdirSync(OUT,{recursive:true});
  for(const [nome,def] of Object.entries(ANIMS)){
    for(let i=0;i<def.n;i++) await render(frame(def.pose(i/def.n))).toFile(`${OUT}/${nome} (${i+1}).png`);
    console.log(nome, def.n, "frames");
  }
  // montagem de inspecao
  await render(frame({})).toFile(OUT+"/_preview.png");
})();
