# jogo-dinos-3d - Contexto do Projeto

## O que é
Jogo de dinos no navegador (web), **estilo Mario 2D / luta**, reusando a **lógica e o
balanceamento** já desenvolvidos no projeto irmão `BotWhatsapp` (arena de dinos / modo
treinador). Projeto **separado e independente** do bot: repo git próprio, pasta própria
(`/root/apps/jogo-dinos-3d`). O bot continua existindo e rodando como está (PM2); aqui
ele serve só de **fonte de regras e design** (o "GDD vivo").

> Começou como tentativa de 3D (Three.js, ver histórico do git), mas a direção escolhida
> pelo dono foi **2D pixel art estilo Mario com dinos lutando** - fica bonito muito mais
> rápido e cabe bem no 1 vCPU da VPS. O código 3D ficou no histórico se um dia quiser voltar.

## Relação com o BotWhatsapp
- Caminho do bot: `/root/apps/BotWhatsapp` (repo separado, **não** mexer por aqui).
- O **core** (motor de combate + roster) foi **portado** de lá pra `packages/core`, em ESM.
- Fontes originais no bot: `commands/dino-combate.js` e `commands/dino-roster.js`.
- Ainda dá pra portar (quando precisar): ciclo de vida/EV/gene/pedras (`dino-treinador.js`),
  quests (`quest-state.js`), economia/loja/arena, e o simulador `tools/sim-balance.js`.

## Estrutura de arquivos
```
package.json          → workspaces (packages/*), type: module
CLAUDE.md             → este arquivo
README.md             → plano/roadmap em prosa
packages/
  core/               → REGRAS PURAS (ESM, roda no navegador E no Node) - fonte única de regra
    src/combate.js    → battle engine portado: TIPOS (ciclo de vantagem), TRACOS base,
                        9 traços despertos, habilidades ocultas (chance escala c/ EV),
                        prepararLado, combate(A,B). RNG INJETAVEL via setRng() (anti-cheat).
    src/roster.js     → 54 dinos (forca/variacao/tipo/traco) + getDino + tierDe
    src/index.js      → reexporta tudo
    test/sim.js       → smoke test (node test/sim.js [N]) - roda N combates pelo motor real
    package.json      → @dinos/core
  server/             → backend
    server.js         → SERVIDOR MVP zero-dependencia (http nativo do Node). Serve o
                        cliente e expoe a API. Importa o core direto. Roda no PM2.
    README.md         → notas (futuro: Fastify + Postgres p/ contas/ranking)
  client/             → frontend
    index.html        → ARENA 2D (Canvas 2D puro, zero dependencia/sem build): cenario
                        Mario-like, dinos com SPRITES REAIS animados (pzUH CC0), recorte
                        automatico por bbox de alfa, animacao de luta + barra de vida,
                        resultado vindo da API (do core). Servido pelo server.js.
    README.md         → notas (futuro: Vite + assets reais)
assets/
  pzuh/               → frames PNG do dino CC0 (pzUH): Idle (1-10), Run (1-8), Dead (1-8)
  CREDITS.md          → creditos/licenca dos assets (CC0)
infra/
  docker-compose.yml  → ESQUELETO (backend + Postgres) p/ quando tiver contas. Hoje NAO usado.
  Caddyfile           → exemplo de reverse proxy. ATENCAO: a VPS usa NGINX, nao Caddy (ver Operacao).
assets/               → sprites/modelos (hoje vazio; sprites desenhados no proprio index.html)
```

## Como rodar (estado atual)
```bash
cd /root/apps/jogo-dinos-3d
node packages/server/server.js          # sobe em http://localhost:3001
# ou, persistente (ja esta assim na VPS):
pm2 start packages/server/server.js --name jogo-dinos && pm2 save
node packages/core/test/sim.js          # so testar o motor no terminal
```
- **Zero dependencia / sem npm install / sem build.** Só Node nativo (http, fs) no server
  e Canvas 2D puro no client. Three.js (versao 3D antiga) usava CDN via importmap.

## Operação na VPS
- VPS Hostinger **KVM 1: 1 vCPU, 4 GB RAM, 50 GB disco, Ubuntu 24.04**. IP `72.60.49.33`,
  host `srv1382292.hstgr.cloud`. **Gargalo = CPU (1 core)**, dividido com o `whatsapp-bot`
  (PM2) e outros serviços (`gpi`, `safemine-backend`). Manter o server enxuto.
- **PM2:** o jogo roda como processo `jogo-dinos` (ao lado de `whatsapp-bot`). `pm2 save`
  já feito (sobrevive a reboot). `pm2 restart jogo-dinos` após mudar o `server.js`
  (o `index.html` é lido fresco a cada request, então mudança no front **não** precisa restart).
- **Firewall (ufw):** está ATIVO. Só liberava OpenSSH e "Nginx Full" (80/443). A porta
  **3001 foi liberada** (`ufw allow 3001/tcp`) pra acesso direto de teste. Endpoint atual:
  **http://72.60.49.33:3001**. (Se um dia ficar "carregando sem erro" de fora: servidor
  parado OU porta fechada OU firewall da nuvem Hostinger - checar nessa ordem.)
- **Nginx já roda** na VPS (80/443). Caminho limpo de produção: subdominio via Nginx
  (HTTPS) -> proxy pra 127.0.0.1:3001, e **fechar a 3001** publica (`ufw delete allow 3001/tcp`).
  O `infra/Caddyfile` é só exemplo; na pratica adaptar pra Nginx.

## API (server.js)
| Rota | Retorno |
|---|---|
| `GET /` | a arena (index.html do client) |
| `GET /api/dinos` | lista dos 54 dinos: nome, emoji, tipo, traco, forca, tier |
| `GET /api/combate?a=<nome>&b=<nome>` | resolve 1 combate pelo core: poderes, notas e vencedor |

## O core (battle engine portado)
- **Não alterar a matemática** sem rodar `node packages/core/test/sim.js` - o balanceamento
  veio validado do bot. Tipos em ciclo (🌊>🦖>🦅>🌊, +7), traços base, 9 traços despertos,
  habilidades ocultas (proc escala com EV).
- **Melhoria propria daqui:** `setRng(fn)` deixa o servidor rodar combate determinístico/
  semeado (essencial pra anti-cheat online; no bot não fazia sentido). `combate()` retorna
  `{ poderA, poderB, la, lb, vencedor }` (o `vencedor` "A"/"B" é novo, prático pro front).

## Cliente (client/index.html)
- **Sprites reais animados** (pack CC0 do pzUH em `assets/pzuh/`), carregados via
  `carregarAnim(nome,n)` -> `carregarFrame(url)`. Cada frame PNG (680x472) tem muito espaço
  vazio, entao no load medimos a **bbox de alfa** uma vez (offscreen canvas + getImageData)
  e guardamos `{img, sx,sy,sw,sh}`; `desenhaFrame` desenha so o recorte com **pés no chão**.
  Isso funciona pra todas as animacoes (inclusive Dead, em que o dino deita).
- **Sistema de packs por manifesto** (`assets/manifest.json`): mapeia dino -> pack de
  sprite. `packs` lista cada pack (`dir`, `faceRight`, `tint`, `anims`); `map` escolhe o
  pack por `byNome` (nome exato), senao `byTipo`, senao `default`. O cliente carrega o
  manifesto + todos os packs no boot (`carregarPack`). **Pra adicionar um dino com arte
  propria:** largar os frames em `assets/<dir>/` no padrao `'<Anim> (<i>).png'` (ex.:
  `Attack (1).png`), registrar em `packs` e mapear em `map.byNome`/`byTipo`. anims: `idle`
  (obrigatorio), `run`, `dead`, `attack`, `hurt`. `tint:true` reaproveita 1 pack recolorindo
  pelo tipo (`HUE_TIPO`: terrestre verde base, aquatico ~120°, aereo ~205°) - só pra base
  neutra/verde. `faceRight:false` se o sprite original olha pra esquerda.
- **Packs ligados hoje:** `pzuh` (T-Rex cartoon, tint=true) = `default` -> terrestre verde,
  aquatico tintado de azul (placeholder); `dragon` (criatura voadora cartoon CC0 da bevouliin,
  tint=false, 4 frames `Fly` usados como idle E run, sem dead/attack) mapeado em
  `byTipo.aereo` -> o aereo agora tem CORPO PROPRIO voador, nao mais o T-Rex roxo.
- **Fontes free de VARIEDADE descartadas** (estilo/licenca ruins): Ragnar (pixel minusculo +
  sheet com legendas grudadas), 2D Dinosaur Set (partes pra rig), "cute fish" OGA-BY (grid
  16x24 de fish 64px pixel art, destoa do cartoon detalhado + precisa credito). A variedade
  DETALHADA virá de packs CraftPix/itch (com Attack) que o dono baixa manualmente e larga em
  `assets/<dir>/` (decisão "os dois"). Falta ainda um corpo proprio pro AQUATICO (cartoon).
- **Pack `barney` = sprite animado A PARTIR de imagem real do bot** (prova de conceito do
  pipeline proprio): pegou `media/dino/barney.jpg` do BotWhatsapp, recortou o fundo e gerou
  frames `Idle`/`Run`/`Attack` por transforms. Mapeado em `byNome["T-Rex"]` (Barney = T-Rex
  roxo). Tem **attack de verdade** (lunge), nao o flash. Ver "Pipeline de sprites proprios".
- O sprite base **olha pra direita**; o lado B é espelhado (`scale(-1,1)`).
- **Animação de luta:** clicar LUTAR -> os dois CORREM (anim Run) até o meio, trocam golpes
  (usa anim `attack` do pack se existir, senão **flash** vermelho - o pzUH NAO tem attack),
  a barra de vida drena (perdedor mais rápido, vencedor sobra proporcional à folga de poder),
  o perdedor cai (anim Dead, rotaciona+desbota) no KO. Vencedor e poderes vêm de `/api/combate`.
- O `server.js` serve `/assets/*` (com guarda anti path-traversal) -> sprites vêm dele.
- **Versão anterior** (pixel art desenhada na mao em grid de chars, com T-Rex dedicado) está
  no historico do git, caso queira voltar ao estilo retro feito a mao.

## Pipeline de sprites proprios (animar imagem estatica) - `tools/`
Transforma UMA imagem real (ex.: `media/dino/*.jpg` do bot) em pack animado, sem redesenhar.
Dois passos, ambos `.cjs` (projeto é ESM, `type:module`) e usam **sharp** (devDep local).

1. **Recorte de fundo** - `node tools/keyout.cjs <in> <out> <mode> [largura]`. Remove o fundo
   por **flood-fill a partir das bordas** atraves de pixels do fundo (para no contorno do dino
   -> corpo solido, buracos preenchidos, props soltos somem). `mode=dark` (fundo quase preto,
   ex. barney.jpg) ou `mode=ocean` (azul). Feather no alpha + `trim`. **Limite:** so funciona
   quando o sujeito CONTRASTA com o fundo; o megalodon falhou (cinza-azulado igual à água) -
   foto assim precisa matting manual/modelo (rembg), nao chroma key.
2. **Gerar frames** - `node tools/gera-sprites.cjs <cutout> <dirSaida> [faceRight]`. Gera
   `Idle`/`Run`/`Attack` aplicando transforms (affine: rotacao + squash) no cutout inteiro.
   **Insight-chave:** o client normaliza altura pra ALTURA fixa, planta os pes no chao e
   recorta a bbox de alfa por frame -> **so ROTACAO (tilt) e ASPECT (squash/stretch) aparecem
   na tela**; translate vertical e escala uniforme somem. Por isso as anims animam por
   rotacao+aspect: idle = sway+respira, run = lean+hop-squash, attack = windup->lunge->contato.
   Squash preserva volume (`sx=1/sqrt(sy)`).

Pra animar outro dino por esse caminho simples: rodar os 2 passos pra `assets/<dir>/`,
registrar o pack no `manifest.json` e mapear. Limitacao: é o cutout inteiro se mexendo (sem
juntas) - pra membro proprio usar o RIG abaixo.

### Sprite DESENHADA do zero (pixel art) - `tools/draw-barney.cjs`
Pack `barneypx`: Barney NAO veio de foto - é **pixel art desenhada por codigo**, seguindo
manuais (Pedro Medeiros/saint11, Slynyrd): canvas pequeno (60x52), **paleta limitada** (~9
cores, 2-3 tons/matiz), **1 fonte de luz** topo-esquerda, **contorno 1px** sem orfao.
- `frame(pose)` monta o T-rex lateral por primitivas (`disc`/`capsule`/`tri`): cauda, corpo,
  pernas, cabeca, focinho, barriga verde, boca+dentes, olho, unhas. `shade()` aplica luz/sombra
  medindo a distancia ate a borda na direcao da luz (rim claro cima/esq, escuro baixo/dir).
  `outline()` poe o contorno por ultimo. `render()` rasteriza o grid de indices e amplia 8x
  **nearest** (sem borrar).
- **Animacao = cada frame redesenhado** (pernas/boca/cauda mudam a SILHUETA), o que sobrevive à
  normalizacao do client - diferente do transform de foto. `Idle` (cauda sway+bob), `Run`
  (pernas alternam no quadril = cycle), `Attack` (boca escancara + thrust). Poses no `ANIMS`.
- Mapeado em `byNome["Allosaurus"]` (pra comparar com o `byNome["T-Rex"]` = barney foto-rig).
- Pack tem `"pixel": true` -> o client desliga `imageSmoothingEnabled` (nearest, crisp).
  Refazer: `node tools/draw-barney.cjs`.

### Rig hierarquico (membros articulados) - barney
O pack `barney` NAO usa o cutout inteiro: tem um **rig esqueletal baked** (membros mexem de
verdade). Pipeline em 2 scripts:
- `tools/barney-parts.sh` - fatia `barney.jpg` em partes (keyout dark + mascaras poligonais):
  `part_head`, `part_torso`, `part_legL`, `part_legR` em `assets/barney/_parts/` (inputs do rig,
  versionados). Refazer: `bash tools/barney-parts.sh`.
- `tools/rig-barney.cjs` - compoe as partes em frames `Idle`/`Run`/`Attack` via ImageMagick
  `-distort SRT` (rotacao em pivo arbitrario). **Hierarquia:** spine (pivo na pelvis) é pai;
  cabeca e pernas sao filhas - cada parte recebe a rotacao da sua junta (pescoco/quadril) E
  DEPOIS a do spine (aninhamento pai->filho). Aplica princiios de animacao: squash&stretch
  volume-preserving (`sx=1/sqrt(sy)`), antecipacao (windup no Attack), overlap/follow-through
  (cabeca atrasada no tempo = lag), ease in/out (`smoothstep` entre keyframes), arcos (rotacao
  ja arqueia). Run = pernas alternam ~15° no quadril (run cycle real). Refazer: `node
  tools/rig-barney.cjs`. Mexer nas poses: editar `ANIMS` no script.
- Cadeia completa do zero: `bash tools/barney-parts.sh && node tools/rig-barney.cjs`.
- Limite atual: front-facing + so 4 partes (braço acena funde com sombra, ficou no torso).
  Costura do quadril coberta pelo torso (angulos pequenos). Pra mais fluidez: mais partes
  (mandibula/braço), mesh/FFD warp em vez de parte rigida, ou rig em runtime no client.

## Sprites prontos na net (alternativa ao desenho na mão) - A DECIDIR
Desenhar 54 dinos na mão é inviável. Há packs gratuitos bons; checar **licença** antes de usar
(CC0 = livre; CC-BY/"free" geralmente pede atribuição e proíbe redistribuir o arquivo cru).
- **Game Art 2D - Free Dino Sprites** (gameart2d.com): dino com animações completas
  (idle/run/jump/dead/hurt) - ótimo p/ jogo de luta. "Free for commercial use", pede crédito.
- **OpenGameArt - "Free Dino Sprites" / "Pixel Dinosaurs"**: vários, alguns CC0.
- **itch.io - "Dino Characters" (arks.itch.io)**: 4 dinos coloridos, simples, free.
Plano se for usar: baixar 1 pack (de preferencia CC0), salvar em `assets/`, e trocar o
`desenhaSprite` por desenho de spritesheet (recorte de frames). Guardar a licença/credito
junto em `assets/CREDITS.md`.

## Roadmap (fatiado, do mais reusavel ao mais novo)
1. ✅ Core portado + endpoint MVP + arena 2D pixel (T-Rex dedicado).
2. Sprites de verdade (pack da net OU mais dinos desenhados) + animações (andar/morder/KO).
3. Mecânica: vários rounds, escolher SEU dino, progressão.
4. Backend + contas (Fastify + Postgres via `infra/docker-compose.yml`) - ai sim Docker.
5. (Opcional, longo prazo) voltar pro 3D.

## Git / convenções
- Repo **separado** do bot, **sem remote** ainda (só local na VPS). Pra publicar:
  `gh repo create jogo-dinos-3d --private --source=. --push`.
- Commits com a identidade **Rafael Brito Valadares** (rafaelbritovaladares@gmail.com),
  **sem** trailer Co-Authored-By Claude (mesma convenção do BotWhatsapp).
- Estilo de mensagem ao usuário (se houver UI textual): evitar travessão longo (—), usar
  vírgula ou " - " (mesma regra do bot).
```
