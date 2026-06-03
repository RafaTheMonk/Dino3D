# client (a fazer)

Frontend 3D no navegador. Stack sugerida: **Vite + Three.js** (ou Babylon.js, que já
vem mais "game engine"). TypeScript recomendado.

- Importa o `@dinos/core` direto (mesmo motor do servidor) pra prever/animar o combate.
- Carrega modelos **glTF/GLB** de `assets/` (a chave do modelo casa com o campo `arquivo`
  do roster).
- Build (`vite build`) gera estáticos em `dist/`, copiados pra `/var/www/jogo-dinos-3d`
  e servidos pelo Caddy (ver `infra/Caddyfile`). **Não vai em container.**

MVP-alvo (passo 1 do roadmap): dois dinos no canvas, botão "lutar", chama `combate()`,
mostra o resultado animado. Sem conta, sem mundo aberto.
