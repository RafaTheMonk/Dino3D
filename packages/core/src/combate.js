// Motor de combate dos dinos (ESM, rule-pure, sem I/O).
// Portado do BotWhatsapp (commands/dino-combate.js): tipos, traços base,
// traços despertos, habilidades ocultas, rolagem e resolução de confronto.
// Roda igual no navegador (cliente) e no Node (servidor) — é a fonte única de regra.
//
// IMPORTANTE: este é o "battle engine" reusado do projeto BotWhatsapp. Toda a
// matemática de balanceamento já foi validada lá (tools/sim-balance.js).

// ── TIPOS (habitat) ─────────────────────────────────────────────────────────
// Ciclo de vantagem (quem vence ganha +BONUS_TIPO no poder da rodada):
//   🌊 Aquático afoga 🦖 Terrestre · 🦖 Terrestre derruba 🦅 Aéreo · 🦅 Aéreo mergulha 🌊 Aquático
export const TIPOS = {
  aquatico:  { emoji: "🌊", nome: "Aquático" },
  terrestre: { emoji: "🦖", nome: "Terrestre" },
  aereo:     { emoji: "🦅", nome: "Aéreo" },
};
export const VENCE_CONTRA = { aquatico: "terrestre", terrestre: "aereo", aereo: "aquatico" };
export const BONUS_TIPO = 7;

export function vantagemTipo(a, b) {
  if (VENCE_CONTRA[a] === b) return 1;
  if (VENCE_CONTRA[b] === a) return -1;
  return 0;
}

// ── TRAÇOS (habilidade única de cada criatura) ───────────────────────────────
export const TRACOS = {
  predador:  { emoji: "🎯", nome: "Predador Letal", desc: "30% de chance de golpe crítico, somando um bônus igual à própria variação." },
  couraca:   { emoji: "🛡️", nome: "Couraça",        desc: "Reduz o poder do oponente em 8 a cada rodada." },
  furia:     { emoji: "🩸", nome: "Fúria",          desc: "Quando a rolagem sai negativa, luta acuado e converte a penalidade em bônus." },
  emboscada: { emoji: "💨", nome: "Emboscada",      desc: "35% de chance de ataque surpresa: +12 de poder." },
  rugido:    { emoji: "😱", nome: "Rugido",         desc: "50% de chance de intimidar e reduzir o poder do oponente em 7 (Colosso é imune)." },
  instinto:  { emoji: "🍀", nome: "Instinto",       desc: "Rola o poder duas vezes e fica com o melhor resultado." },
  colosso:   { emoji: "🗿", nome: "Colosso",        desc: "Tamanho descomunal: +5 de poder fixo e imune a Rugido." },
  rasante:   { emoji: "🪶", nome: "Voo Rasante",    desc: "Mergulho ágil: rola o poder duas vezes e fica com o melhor, e 35% de bote certeiro somando +variação." },

  // ── TRAÇOS DESPERTOS (3 tipos × 3 estilos = 9) ──
  maremoto:       { emoji: "🌊", nome: "Maremoto",           desc: "Onda crescente: +variação sempre, e 25% de romper com +12 extra." },
  mare:           { emoji: "🌀", nome: "Marés",              desc: "Defesa fluida: -7 no oponente e rolagem negativa amortecida pela metade." },
  corrente:       { emoji: "🌊", nome: "Corrente Profunda",  desc: "Oportunista das águas: vantagem de tipo conta em dobro e 30% de bote +10." },
  terremoto:      { emoji: "💥", nome: "Terremoto",          desc: "Rompe a terra: -11 no poder do oponente, ignorando defesas." },
  muralha:        { emoji: "🧱", nome: "Muralha Viva",       desc: "Inabalável: +5 de poder fixo e -9 no oponente." },
  estouro:        { emoji: "🐂", nome: "Estouro",            desc: "Investida bruta: 40% de surpresa com +14 de poder." },
  furacao:        { emoji: "🌪️", nome: "Furacão",            desc: "Tempestade: rola o poder 3 vezes e fica com a melhor, +5." },
  olhotempestade: { emoji: "🌬️", nome: "Olho da Tempestade", desc: "Esquiva no vento: -9 no poder do oponente." },
  picada:         { emoji: "🦅", nome: "Picada Mortal",      desc: "Mergulho letal: 35% de crítico somando o dobro da variação." },
};

// ── HABILIDADES OCULTAS (formas despertas; chance escala com EV) ──────────────
export const OCULTA_VALOR = 9;
export const OCULTA_CHANCE_MIN = 0.10;
export const OCULTA_CHANCE_MAX = 0.50;
export const HABILIDADES_OCULTAS = {
  aquatico_ofensivo:    { nome: "Vagalhão",            emoji: "🌊", alvo: "self",     valor: OCULTA_VALOR },
  aquatico_defensivo:   { nome: "Pressão Abissal",     emoji: "🌀", alvo: "oponente", valor: OCULTA_VALOR },
  aquatico_oportunista: { nome: "Espreita Abissal",    emoji: "👁️", alvo: "self",     valor: OCULTA_VALOR },
  terrestre_ofensivo:   { nome: "Erupção",             emoji: "🌋", alvo: "self",     valor: OCULTA_VALOR },
  terrestre_defensivo:  { nome: "Pele de Pedra",       emoji: "🪨", alvo: "oponente", valor: OCULTA_VALOR },
  terrestre_oportunista:{ nome: "Mandíbula do Trovão", emoji: "⚡", alvo: "self",     valor: OCULTA_VALOR },
  aereo_ofensivo:       { nome: "Vento Cortante",      emoji: "🌪️", alvo: "self",     valor: OCULTA_VALOR },
  aereo_defensivo:      { nome: "Calmaria",            emoji: "🍃", alvo: "oponente", valor: OCULTA_VALOR },
  aereo_oportunista:    { nome: "Estocada Celeste",    emoji: "🗡️", alvo: "self",     valor: OCULTA_VALOR },
};

export function montarOculta(formaKey, evFrac) {
  const base = HABILIDADES_OCULTAS[formaKey];
  if (!base) return null;
  const f = Math.max(0, Math.min(1, evFrac || 0));
  const chance = OCULTA_CHANCE_MIN + (OCULTA_CHANCE_MAX - OCULTA_CHANCE_MIN) * f;
  return { key: formaKey, nome: base.nome, emoji: base.emoji, alvo: base.alvo, valor: base.valor, chance };
}

const REDUCAO_DESPERTA = { mare: 7, terremoto: 11, muralha: 9, olhotempestade: 9 };
const NOTA_DESPERTA = {
  mare:           "🌀 Marés (-7 no oponente)",
  terremoto:      "💥 Terremoto (-11 no oponente)",
  muralha:        "🧱 Muralha Viva (-9 no oponente)",
  olhotempestade: "🌬️ Olho da Tempestade (-9 no oponente)",
};

// RNG injetável: por padrão Math.random, mas o servidor pode passar um RNG
// semeado pra deixar a partida determinística/auditável (anti-cheat).
let _rng = Math.random;
export function setRng(fn) { _rng = typeof fn === "function" ? fn : Math.random; }

export function randInt(min, max) {
  return Math.floor(_rng() * (max - min + 1)) + min;
}
export function formatRoll(roll) { return roll >= 0 ? `+${roll}` : `${roll}`; }

// Efeitos que dependem só da própria criatura (rolagem + traços pessoais).
export function prepararLado(d) {
  const notas = [];
  let roll = randInt(-d.variacao, d.variacao);

  if (d.traco === "instinto") {
    const r2 = randInt(-d.variacao, d.variacao);
    if (r2 > roll) roll = r2;
    notas.push("🍀 Instinto (melhor de 2)");
  }
  if (d.traco === "rasante") {
    const r2 = randInt(-d.variacao, d.variacao);
    if (r2 > roll) roll = r2;
    notas.push("🪶 Voo Rasante (melhor de 2)");
  }
  if (d.traco === "furia" && roll < 0) {
    roll = -roll;
    notas.push("🩸 Fúria (acuado: penalidade vira bônus)");
  }

  let bonus = 0;
  if (d.traco === "predador" && _rng() < 0.30) { bonus += d.variacao; notas.push(`🎯 Predador Letal (crítico +${d.variacao})`); }
  if (d.traco === "emboscada" && _rng() < 0.35) { bonus += 12; notas.push("💨 Emboscada (surpresa +12)"); }
  if (d.traco === "rasante" && _rng() < 0.35) { bonus += d.variacao; notas.push(`🪶 Voo Rasante (bote +${d.variacao})`); }
  if (d.traco === "colosso") { bonus += 5; notas.push("🗿 Colosso (+5)"); }

  // Traços DESPERTOS (efeitos próprios)
  if (d.traco === "furacao") {
    const r2 = randInt(-d.variacao, d.variacao), r3 = randInt(-d.variacao, d.variacao);
    roll = Math.max(roll, r2, r3); bonus += 5; notas.push("🌪️ Furacão (melhor de 3, +5)");
  }
  if (d.traco === "mare" && roll < 0) { roll = Math.round(roll / 2); notas.push("🌀 Marés (maré baixa amortecida)"); }
  if (d.traco === "maremoto") {
    bonus += d.variacao; notas.push(`🌊 Maremoto (onda +${d.variacao})`);
    if (_rng() < 0.25) { bonus += 12; notas.push("🌊 Maremoto rompe (+12)"); }
  }
  if (d.traco === "corrente" && _rng() < 0.30) { bonus += 10; notas.push("🌊 Corrente Profunda (bote +10)"); }
  if (d.traco === "muralha") { bonus += 5; notas.push("🧱 Muralha Viva (+5 firme)"); }
  if (d.traco === "estouro" && _rng() < 0.40) { bonus += 14; notas.push("🐂 Estouro (surpresa +14)"); }
  if (d.traco === "picada" && _rng() < 0.35) { bonus += d.variacao * 2; notas.push(`🦅 Picada Mortal (crítico +${d.variacao * 2})`); }

  return { roll, bonus, notas };
}

// Resolve um confronto completo entre dois lados (A e B). Retorna poderes finais e log.
export function combate(A, B) {
  const la = prepararLado(A);
  const lb = prepararLado(B);
  let poderA = A.forca + la.roll + la.bonus;
  let poderB = B.forca + lb.roll + lb.bonus;

  if (A.traco === "couraca") { poderB -= 8; la.notas.push("🛡️ Couraça (-8 no oponente)"); }
  if (A.traco === "rugido" && _rng() < 0.5) {
    if (B.traco === "colosso") la.notas.push("😱 Rugido falhou (Colosso é imune)");
    else { poderB -= 7; la.notas.push("😱 Rugido (-7 no oponente)"); }
  }
  if (B.traco === "couraca") { poderA -= 8; lb.notas.push("🛡️ Couraça (-8 no oponente)"); }
  if (B.traco === "rugido" && _rng() < 0.5) {
    if (A.traco === "colosso") lb.notas.push("😱 Rugido falhou (Colosso é imune)");
    else { poderA -= 7; lb.notas.push("😱 Rugido (-7 no oponente)"); }
  }

  if (REDUCAO_DESPERTA[A.traco]) { poderB -= REDUCAO_DESPERTA[A.traco]; la.notas.push(NOTA_DESPERTA[A.traco]); }
  if (REDUCAO_DESPERTA[B.traco]) { poderA -= REDUCAO_DESPERTA[B.traco]; lb.notas.push(NOTA_DESPERTA[B.traco]); }

  if (A.oculta && _rng() < A.oculta.chance) {
    if (A.oculta.alvo === "oponente") { poderB -= A.oculta.valor; la.notas.push(`✨ ${A.oculta.emoji} ${A.oculta.nome} (-${A.oculta.valor} no oponente)`); }
    else { poderA += A.oculta.valor; la.notas.push(`✨ ${A.oculta.emoji} ${A.oculta.nome} (+${A.oculta.valor})`); }
  }
  if (B.oculta && _rng() < B.oculta.chance) {
    if (B.oculta.alvo === "oponente") { poderA -= B.oculta.valor; lb.notas.push(`✨ ${B.oculta.emoji} ${B.oculta.nome} (-${B.oculta.valor} no oponente)`); }
    else { poderB += B.oculta.valor; lb.notas.push(`✨ ${B.oculta.emoji} ${B.oculta.nome} (+${B.oculta.valor})`); }
  }

  const v = vantagemTipo(A.tipo, B.tipo);
  if (v === 1) {
    poderA += BONUS_TIPO; la.notas.push(`${TIPOS[A.tipo].emoji} Vantagem de tipo (+${BONUS_TIPO})`);
    if (A.traco === "corrente") { poderA += BONUS_TIPO; la.notas.push(`🌊 Corrente Profunda (vantagem dobrada +${BONUS_TIPO})`); }
  } else if (v === -1) {
    poderB += BONUS_TIPO; lb.notas.push(`${TIPOS[B.tipo].emoji} Vantagem de tipo (+${BONUS_TIPO})`);
    if (B.traco === "corrente") { poderB += BONUS_TIPO; lb.notas.push(`🌊 Corrente Profunda (vantagem dobrada +${BONUS_TIPO})`); }
  }

  const vencedor = poderA >= poderB ? "A" : "B";
  return { poderA, poderB, la, lb, vencedor };
}
