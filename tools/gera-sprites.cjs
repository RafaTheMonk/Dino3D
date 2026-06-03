// Gera frames animados a partir de UM cutout PNG, por transforms (rotacao+squash).
// Client normaliza altura+planta pes+recorta bbox => so rotacao e aspect aparecem.
// Uso: node tools/gera-sprites.cjs <cutout.png> <dirSaida> [faceRight(1/0)]
const sharp = require("sharp");
const fs = require("fs");
const [,, src, outDir, fr="1"] = process.argv;
const faceRight = fr !== "0";
const S = faceRight ? 1 : -1;   // espelha direcao do lean conforme faceRight

// volume-preserving squash: dado sy, sx compensa
const sq = (sy)=> ({ sx: 1/Math.sqrt(sy), sy });

// rad helper
const rad = d => d*Math.PI/180;
// matriz affine = R(theta) . S(sx,sy)  (sharp .affine espera [[a,b],[c,d]])
function mat(deg, sx, sy){
  const t=rad(deg), c=Math.cos(t), s=Math.sin(t);
  return [[c*sx, -s*sy], [s*sx, c*sy]];
}

// anims: cada frame = { deg, sy }  (sx derivado). deg>0 = lean p/ frente (right-facing)
function lerp(a,b,k){ return a+(b-a)*k; }
function ciclo(n, fn){ return Array.from({length:n}, (_,i)=> fn(i/n, i)); }

const ANIMS = {
  // respira: aspect pulsa, leve sway
  Idle: ciclo(6, (p)=>{ const breathe=Math.sin(p*2*Math.PI); return { deg: S*1.6*Math.sin(p*2*Math.PI), sy: 1+0.035*breathe }; }),
  // hop: stretch no ar, squash no chao + lean p/ frente
  Run: ciclo(6, (p)=>{ const hop=Math.sin(p*2*Math.PI); return { deg: S*7 + S*2*hop, sy: 1+0.06*hop }; }),
  // windup -> lunge -> contato -> recover
  Attack: [
    { deg: S*-7, sy: 1.05 },   // recua/levanta
    { deg: S*10, sy: 1.06 },   // avança esticando
    { deg: S*16, sy: 0.92 },   // contato, esmaga
    { deg: S*4,  sy: 1.0  },   // recompoe
  ],
};

(async()=>{
  fs.mkdirSync(outDir, { recursive:true });
  const meta = await sharp(src).metadata();
  for(const [nome, frames] of Object.entries(ANIMS)){
    for(let i=0;i<frames.length;i++){
      const { deg, sy } = frames[i];
      const { sx } = sq(sy);
      const m = mat(deg, sx, sy);
      const buf = await sharp(src)
        .affine(m, { background:{r:0,g:0,b:0,alpha:0} })
        .trim({ threshold:1 })
        .png().toBuffer();
      const dst = `${outDir}/${nome} (${i+1}).png`;
      fs.writeFileSync(dst, buf);
    }
    console.log(nome, frames.length, "frames");
  }
})();
