// Smoke test do core: roda N combates aleatórios e reporta a saúde da matemática.
// Prova que o battle engine portado funciona fora do WhatsApp. `npm run sim`.
import { dinossauros, getDino, tierDe, combate } from "../src/index.js";

const N = Number(process.argv[2]) || 5000;
let a = 0, b = 0;

for (let i = 0; i < N; i++) {
  const A = dinossauros[Math.floor(Math.random() * dinossauros.length)];
  const B = dinossauros[Math.floor(Math.random() * dinossauros.length)];
  const r = combate({ ...A }, { ...B });
  if (r.vencedor === "A") a++; else b++;
}

console.log(`Roster: ${dinossauros.length} dinos`);
console.log(`${N} combates aleatorios -> A:${a} B:${b}`);

// Confronto-exemplo com log, pra inspecionar
const trex = getDino("T-Rex");
const mega = getDino("Megalodon");
const r = combate({ ...trex }, { ...mega });
console.log(`\nExemplo: ${trex.nome} (${tierDe(trex.forca)}) vs ${mega.nome} (${tierDe(mega.forca)})`);
console.log(`  poderes: ${r.poderA} x ${r.poderB} -> vence ${r.vencedor === "A" ? trex.nome : mega.nome}`);
console.log("  notas A:", r.la.notas.join(" | ") || "(nenhuma)");
console.log("  notas B:", r.lb.notas.join(" | ") || "(nenhuma)");
