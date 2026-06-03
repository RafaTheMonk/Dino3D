// Rig hierarquico baked: partes (cabeca/torso/pernas) -> frames compostos.
// Pai=spine(pelvis); filhos=cabeca,pernas. Cada parte: SRT na junta, depois SRT do spine.
// Aplica princípios: squash&stretch (vol-preserving), antecipacao, overlap (lag), ease in/out.
const { execSync } = require("child_process");
const fs = require("fs");
const DIR = "assets/barney/_parts", OUT = "assets/barney", TMP = "assets/barney/_parts/_tmp";
const W = 480, H = 947;
fs.mkdirSync(OUT, { recursive:true }); fs.mkdirSync(TMP, { recursive:true });

// pivos (coords full-canvas)
const ROOT = [235,560], NECK = [160,205], HIPL = [185,575], HIPR = [255,575];
// z-order tras->frente
const Z = ["legL","legR","torso","head"];
const PIV = { head:NECK, legL:HIPL, legR:HIPR, torso:null };

const TAU = Math.PI*2;
const smooth = t => t<=0?0 : t>=1?1 : t*t*(3-2*t);          // ease in/out
// interpola lista de keyframes [{t,...vals}] no tempo k(0..1)
function kf(keys, k, field){
  for(let i=0;i<keys.length-1;i++){
    const a=keys[i], b=keys[i+1];
    if(k>=a.t && k<=b.t){ const u=smooth((k-a.t)/(b.t-a.t)); return a[field]+(b[field]-a[field])*u; }
  }
  return keys[keys.length-1][field];
}

// cada anim retorna, por frame, os angulos das juntas + spine(angle,scaleY)
const ANIMS = {
  Idle: { n:8, pose:(p)=>{ const s=Math.sin(p*TAU); return {
    spineA: 1.2*s, spineSy: 1+0.03*s,
    head: 1.6*Math.sin((p-0.12)*TAU),        // lag = overlap
    legL: 0, legR: 0 }; } },
  Run: { n:8, pose:(p)=>{ const s=Math.sin(p*TAU); return {
    spineA: 6 + 2*s, spineSy: 1+0.05*Math.sin(p*2*TAU),
    head: 3*Math.sin((p-0.1)*TAU),
    legL: 15*Math.sin(p*TAU), legR: 15*Math.sin(p*TAU+Math.PI) }; } },
  Attack: { n:6, pose:(p)=>{        // antecipacao -> lunge(ease-out) -> contato -> recover
    const A=[ {t:0,sp:0,sy:1,hd:0,lg:0},{t:0.18,sp:-8,sy:1.03,hd:-6,lg:-4},
              {t:0.5,sp:14,sy:1.0,hd:8,lg:6},{t:0.66,sp:18,sy:0.9,hd:10,lg:4},
              {t:1,sp:4,sy:1.0,hd:2,lg:0} ];
    return { spineA:kf(A,p,"sp"), spineSy:kf(A,p,"sy"), head:kf(A,p,"hd"),
             legL:kf(A,p,"lg"), legR:-kf(A,p,"lg") }; } },
};

function sh(cmd){ execSync(cmd, { stdio:["ignore","ignore","inherit"] }); }
function srtSpine(sy,a){ const sx=1/Math.sqrt(sy); return `-distort SRT "${ROOT[0]},${ROOT[1]} ${sx.toFixed(4)},${sy.toFixed(4)} ${a.toFixed(2)}"`; }
function srtJoint(piv,a){ return `-distort SRT "${piv[0]},${piv[1]} ${a.toFixed(2)}"`; }

for(const [nome, def] of Object.entries(ANIMS)){
  for(let i=0;i<def.n;i++){
    const ps = def.pose(i/def.n);
    const layers=[];
    for(const part of Z){
      const piv = PIV[part];
      const jAng = part==="torso"?0:(ps[part]||0);
      const f = `${TMP}/${part}.png`;
      let cmd = `convert ${DIR}/part_${part}.png -background none -virtual-pixel transparent`;
      if(piv) cmd += ` ${srtJoint(piv, jAng)}`;          // rotacao local na junta
      cmd += ` ${srtSpine(ps.spineSy, ps.spineA)}`;       // transform do pai (spine)
      cmd += ` ${f}`;
      sh(cmd);
      layers.push(f);
    }
    // compoe z-order + trim
    const comp = `convert -size ${W}x${H} xc:none ${layers.map(l=>`${l} -composite`).join(" ")} -trim +repage "${OUT}/${nome} (${i+1}).png"`;
    sh(comp);
  }
  console.log(nome, def.n, "frames");
}
