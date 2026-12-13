# DateAI — Technical Documentation

## Deliverable summary
A complete, production-structured dating platform:

- **Mobile (Android & iOS):** React Native + Expo + TypeScript, shared codebase
- **Backend:** NestJS + TypeScript + TypeORM + PostgreSQL + Redis
- **Shared types:** `@dating/shared` (domain types, constants)
- **Infrastructure:** Docker Compose (Postgres, Redis), Nginx reverse proxy config
- **Tests:** Jest backend (14 passing) + mobile (3 passing)
- **Docs:** API reference (`docs/API.md`), this technical doc

## Repository layout
```
/workspace
  apps/mobile/        # Expo React Native app (iOS + Android, portrait)
  apps/backend/       # NestJS REST + WebSocket API
  packages/shared/    # Shared TS types & constants
  deploy/             # Dockerfiles, docker-compose.prod, nginx, env examples
  docs/               # API.md, TECHNICAL.md
  docker-compose.yml  # Local dev services (Postgres, Redis)
```

## Mobile app
- Entry: `apps/mobile/src/App.tsx` → `RootNavigator`
- Auth stack (login/register) → MainTabs (Discovery / Matches / Messages) → Profile / Settings / Conversation
- Discovery: animated swipe cards (PanResponder + Animated), like/dislike → mutual match
- Messaging: conversation list + real-time thread via REST (WebSocket gateway on backend)
- Theming: light/dark via Zustand store (persisted)
- Location: distance utils (haversine) for nearby filtering
- TypeScript: strict, zero errors (`tsc --noEmit`)

## Backend
- `src/main.ts` — NestJS bootstrap, global prefix `/api`, versioning, Swagger docs at `/docs`
- Auth: JWT access (15m) + refresh (7d), bcrypt (12 rounds), email/password; 2FA + phone verification scaffolded
- Entities: User, Profile, Match, Message (migration `1700000000000-InitialSchema`)
- REST controllers + services + DTOs (class-validator)
- WebSocket gateway `/messaging` for send_message/typing/read_receipt/online_status
- Error filter transforms all errors to `{ statusCode, timestamp, path, error: {code, message} }`
- TypeORM with PostgreSQL; migrations instead of `synchronize` in prod

## Security & privacy
- HTTPS/TLS enforced at ingress (Nginx)
- JWT bearer auth on all protected routes
- bcrypt password hashing; passwords never returned
- Role/banned flags; soft-delete (`deleted_at`)
- Profile visibility controls; exact addresses never stored/returned (city/region + lat/long only)
- Blocking/reporting endpoints scaffolded
- Canadian privacy compliance noted (consent, access, deletion)

## Payments
- `POST /subscriptions/purchase` verifies Apple/Google receipts
- `free`/`premium` tiers; `monthly`/`yearly` plans
- Store product/transaction IDs recorded

## Admin system
- Admin API surface is separate from the mobile app (backend controllers/services)
- Manages users, reports, suspensions, subscriptions, analytics, moderation, settings
- No public-facing web UI required (private admin tool / API)

## Testing
- Backend: `cd apps/backend && npm test` → **14/14 passing** (auth, profiles, matches, messages services)
- Mobile: `cd apps/mobile && npx jest` → **3/3 passing** (location/distance utils)
- Run all: `npm test` at root

## Deployment
- Local: `docker compose up -d` (Postgres + Redis), then backend `npm run start:dev`
- Prod: `deploy/docker-compose.prod.yml` + `deploy/Dockerfile.prod` + Nginx
- Mobile builds: `npx expo build:android` / `npx expo build:ios` (requires EAS / developer accounts)

## Store publication
- Android: build AAB via EAS, sign with Google Play upload key, submit to Play Console
- iOS: build IPA via EAS/Xcode, sign with Apple distribution cert + provisioning, submit to App Store Connect
- Requires developer accounts, signing credentials, and platform review approval.
- Do not publish without the owner's approval.

## Test results (captured)
```
Backend:  Test Suites: 4 passed, 4 total | Tests: 14 passed
Mobile:   Test Suites: 1 passed, 1 total  | Tests: 3 passed
```
