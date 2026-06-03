# jogo-dinos-3d

Jogo 3D de dinos no navegador, estilo Pokémon, **reusando a lógica e o balanceamento**
já desenvolvidos no projeto `BotWhatsapp` (a arena de dinos / modo treinador).

Projeto **separado e independente** do bot. O bot continua existindo e rodando como está
(PM2); aqui ele serve só de **fonte de regras e design** (o "GDD vivo").

## Estrutura (monorepo)

```
packages/
  core/      ← regras puras: battle engine + roster, PORTADO do bot (ESM, roda no
               navegador E no Node). É a fonte única de regra — servidor valida, cliente prevê.
  server/    ← backend Node (estado por conta, matchmaking, anti-cheat). Usa o core. [a fazer]
  client/    ← frontend 3D (Three.js ou Babylon). Usa o core. [a fazer]
infra/       ← docker-compose (server + Postgres) e Caddyfile (reverse proxy)
assets/      ← modelos glTF/GLB, texturas (o grande trabalho novo)
```

## O que já foi portado do BotWhatsapp

- `packages/core/src/combate.js` ← `commands/dino-combate.js`
  Tipos (ciclo de vantagem), traços base, 9 traços despertos, habilidades ocultas
  (chance escala com EV), rolagem e `combate(A, B)`. **RNG injetável** (`setRng`) pra o
  servidor rodar partidas determinísticas/auditáveis.
- `packages/core/src/roster.js` ← `commands/dino-roster.js`
  Os 54 dinos com força/variação/tipo/traço + `getDino` e `tierDe`. O campo `arquivo`
  (arte 2D) vira, no jogo 3D, a **chave do modelo glTF** correspondente.

Validação: `cd packages/core && node test/sim.js` (roda N combates pelo motor real).

### Ainda por portar do bot (lógica pura, quando precisar)

- Ciclo de vida / EV / gene / pedras (de `commands/dino-treinador.js`, separando regra de I/O)
- Quests (`commands/quest-state.js`)
- Economia / loja / mercado / arena (regras, sem a persistência em arquivo)
- `tools/sim-balance.js` → validador de balanceamento

## Decisões de arquitetura / deploy

VPS: **Hostinger KVM 1 — 1 vCPU, 4 GB RAM, 50 GB disco, Ubuntu 24.04** (já roda o
bot WhatsApp + outros serviços). **O gargalo é a CPU (1 core só).**

- **Frontend = estático.** Depois do build (Vite) são arquivos HTML/JS/glb; servidos
  direto pelo reverse proxy. Não precisa de Node em runtime nem de container.
- **Backend + banco = Docker (compose).** Isola do bot (Node/deps próprios) e o Postgres
  sobe em 5 linhas sem sujar o host. Ver `infra/docker-compose.yml`.
- **Reverse proxy (Caddy)** na frente, roteando o endpoint:
  `jogo.dominio` → estático; `jogo.dominio/api` → container do backend. Caddy dá HTTPS
  automático. Ver `infra/Caddyfile`.
- **Cuidado com 1 vCPU:** nada de SSR pesado nem física no servidor. Mantenha o servidor
  enxuto (validação de combate + estado), deixe render/física no cliente. Lembre que o
  bot WhatsApp divide essa mesma CPU.

## Roadmap sugerido (fatiado, do mais reusável ao mais novo)

1. **MVP de batalha** (reusa ~100% do core): dois dinos no canvas 3D, botão "lutar",
   resolve pelo `combate()` e anima o resultado. Sem mundo aberto, sem conta.
2. **Backend + contas**: persistir o dino do jogador (gene/EV), login, ranking.
3. **Progressão**: portar treino/EV/quests/loja do bot pro server.
4. **Overworld** (a parte cara/Pokémon de verdade): mapa, captura, NPCs. Só depois do resto.

> O salto de esforço real não é a lógica (já temos), é **arte 3D**: modelos glTF
> riggados + animações dos dinos. A arte 2D do bot serve de referência visual, não de asset.
