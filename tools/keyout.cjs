// Remove fundo por FLOOD-FILL das bordas. mode: dark (fundo preto) | ocean (azul).
// Uso: node tools/keyout.cjs <in> <out> <mode> [larguraAlvo]
const sharp = require("sharp");
const [,, inp, outp, mode="dark", Wq] = process.argv;
const W = parseInt(Wq||"900",10);
(async()=>{
  const { data, info } = await sharp(inp).resize({ width:W }).ensureAlpha().raw().toBuffer({ resolveWithObject:true });
  const { width:w, height:h, channels:c } = info;
  const N = w*h;
  const isBg = (i)=>{
    const r=data[i*c], g=data[i*c+1], b=data[i*c+2];
    const bright=(r+g+b)/3;
    if(mode==="ocean"){ return (b-Math.max(r,g))>6 || (b>=r&&bright<60); }
    return bright < 42;                 // dark: fundo quase preto
  };
  const bg = new Uint8Array(N), stack=[];
  const push=(x,y)=>{ if(x<0||y<0||x>=w||y>=h)return; const i=y*w+x; if(bg[i]||!isBg(i))return; bg[i]=1; stack.push(i); };
  for(let x=0;x<w;x++){ push(x,0); push(x,h-1); }
  for(let y=0;y<h;y++){ push(0,y); push(w-1,y); }
  while(stack.length){ const i=stack.pop(), x=i%w, y=(i/w)|0; push(x+1,y); push(x-1,y); push(x,y+1); push(x,y-1); }
  const out = Buffer.from(data);
  for(let i=0;i<N;i++) out[i*c+3] = bg[i] ? 0 : 255;
  const a = await sharp(out,{raw:{width:w,height:h,channels:c}}).extractChannel(3).blur(0.8).toBuffer();
  const rgb = await sharp(out,{raw:{width:w,height:h,channels:c}}).removeAlpha().toBuffer();
  await sharp(rgb,{raw:{width:w,height:h,channels:3}})
    .joinChannel(a,{raw:{width:w,height:h,channels:1}})
    .trim({ threshold:1 }).png().toFile(outp);
  const m = await sharp(outp).metadata();
  console.log("ok", outp, m.width+"x"+m.height);
})();
