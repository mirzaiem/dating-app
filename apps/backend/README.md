# DateAI Backend (NestJS)

Centralized API for the DateAI dating platform (iOS & Android mobile clients).

## Stack
- Node.js, NestJS, TypeScript
- PostgreSQL + TypeORM (primary data store)
- Redis (cache/sessions)
- JWT access + refresh tokens, bcrypt password hashing
- WebSockets (Socket.IO) for real-time messaging/typing/read receipts
- Swagger (OpenAPI) at `/api/docs`
- Docker

## Modules
- `auth` — register, login, refresh, logout, forgot-password, me
- `users` — user lookup
- `profiles` — profile CRUD, photos, discovery
- `matches` — like/dislike, mutual matches, pending likes, unmatch
- `messages` — send, conversation list, pagination, read receipts
- `messages.gateway` — WebSocket messaging namespace `/messaging`

## Run locally
```bash
cd /workspace/apps/backend
cp .env.example .env
docker compose -f /workspace/docker-compose.yml up -d   # Postgres + Redis
npm install
npm run start:dev        # :3000 (ts-node watch)
```

## Build & production
```bash
npm run build            # tsc (emit)
npm run start:prod       # node dist/apps/backend/src/main.js
```

## Tests
```bash
npm test                 # Jest — 14/14 passing (service layer)
npm run test:cov         # coverage
```

## API docs
See `/workspace/docs/API.md` for the full endpoint reference.

## Database
Migrations live in `src/migration/`. Schema SQL reflects users, profiles, matches, messages.

> Do not deploy or publish without the owner's approval.
