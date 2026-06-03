# server (a fazer)

Backend Node do jogo. Responsabilidades:

- **Autoridade do combate**: resolve a batalha com `@dinos/core` usando RNG semeado
  (`setRng`) pra ser determinístico e auditável. O cliente só prevê/anima; o servidor decide.
- **Estado por conta**: dino do jogador (gene, EV, traço, forma desperta), inventário, ranking.
- **Persistência**: Postgres (ver `infra/docker-compose.yml`).

Stack sugerida: Node + Fastify (leve, importa por causa do 1 vCPU) + Prisma/Postgres.
Importa o core via workspace: `import { combate } from "@dinos/core"`.

Quando for criar: precisa de um `Dockerfile` aqui (o compose faz `build: ../packages/server`).
