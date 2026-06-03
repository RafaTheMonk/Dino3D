# Registro de sessão - jogo-dinos-3d (handoff)

> Última sessão: 03/06/2026. Leia este arquivo + o `CLAUDE.md` pra retomar.

## Onde paramos (estado atual, tudo commitado e NO AR)

- Servidor `jogo-dinos` rodando no PM2, porta **3001** -> http://72.60.49.33:3001
- Arena 2D (Canvas), sprites reais animados, combate vindo do core do BotWhatsapp via `/api/combate`.
- **Sistema de packs por manifesto** (`assets/manifest.json`) funcionando: mapeia dino -> pack de sprite.

### Packs ligados
| slot | pack | corpo | obs |
|---|---|---|---|
| terrestre | `pzuh` (default, tint) | T-Rex cartoon verde | CC0, tem idle/run/dead |
| aéreo | `dragon` (byTipo.aereo) | criatura voadora cartoon | **NOVO nesta sessão**, CC0 bevouliin, só 4 frames `Fly` (idle+run), sem dead/attack |
| aquático | `pzuh` tintado de azul | T-Rex azul | **PLACEHOLDER** - falta corpo próprio |

### Último commit
`c4daa8b feat(client): pack do dragao (aereo CC0) ligado por tipo + peixe descartado`

## O que falta / próximos passos

1. **Corpo próprio pro AQUÁTICO** (cartoon, no estilo do T-Rex/dragão). Hoje é só T-Rex azul.
2. **Animação de ATAQUE de verdade.** Hoje todo golpe é o flash vermelho (nenhum pack tem `attack`).
   O motor JÁ suporta: é só um pack ter frames `Attack (i).png` e declarar `attack` no manifesto.
3. **Mais variedade** (decisão "os dois"): o dono baixa packs detalhados do CraftPix/itch
   (login obrigatório, eu não puxo sozinho) e larga em `assets/<dir>/`. Eu fatio/ligo.

### Como ligar um pack novo (trivial)
1. Frames em `assets/<dir>/` no padrão `'<Anim> (<i>).png'` (ex.: `Attack (1).png`, `Idle (1).png`).
2. Em `assets/manifest.json`, adicione em `packs`:
   ```json
   "raptor": { "dir": "raptor", "faceRight": true, "tint": false,
     "anims": { "idle": {"name":"Idle","n":8}, "run": {"name":"Run","n":6},
                "attack": {"name":"Attack","n":5}, "dead": {"name":"Dead","n":5} } }
   ```
3. Mapeie em `map.byNome` (nome exato do dino) ou `map.byTipo`.
4. `pm2 restart jogo-dinos` + F5. Sem mexer em código.

## Fontes JÁ avaliadas e DESCARTADAS (não reusar)
- **Ragnar** (cartoon platformer chars): pixel minúsculo + sheet com legendas grudadas, fatiou feio.
- **2D Dinosaur Set** (CC0): vem em partes pra rig, não em frames prontos.
- **"cute fish"** (OGA-BY): grid 16x24 de peixes 64px pixel art, destoa do cartoon detalhado + precisa crédito.

## Operação
```bash
cd /root/apps/jogo-dinos-3d
pm2 restart jogo-dinos      # após mudanças
pm2 logs jogo-dinos         # logs
curl -s http://localhost:3001/assets/manifest.json   # ver packs ligados
```

## Nota
- O usuário mencionou ter adicionado o "caveman" (instalado por conta própria via curl). Não foi
  usado neste projeto; nenhuma ação pendente da minha parte sobre isso.
