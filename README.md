# Dating Platform — Cross-Platform Mobile Dating Application

A production-quality, AI-powered dating application for Android and iOS with a shared React Native + Expo codebase and a centralized NestJS backend.

## Architecture

```
workspace/
├── apps/
│   ├── mobile/            # Expo + React Native + TypeScript (iOS & Android)
│   └── backend/           # NestJS + TypeScript + TypeORM + PostgreSQL + Redis
├── packages/
│   └── shared/            # Shared types, constants, and utilities
├── deploy/                # Production deployment configuration
└── docker-compose.yml     # Local development services (PostgreSQL, Redis)
```

## Technology Stack

**Mobile (Android & iOS)**
- React Native, Expo SDK, TypeScript
- React Navigation (stack + tabs)
- Expo SecureStore, Expo Location, Expo Notifications
- Light/dark themes, responsive layouts, portrait orientation

**Backend**
- Node.js, NestJS, TypeScript
- PostgreSQL (primary), Redis (cache/sessions)
- TypeORM, JWT authentication, WebSockets (real-time messaging)
- REST API, Docker

## Status

This is a greenfield implementation. The codebase is being built incrementally:
1. Backend API (auth, users, profiles, matches, messaging)
2. Mobile application (navigation, auth, discovery, matching, messaging)
3. Automated test suite + results
4. Deployment & store-ready configuration

Do not deploy or publish without the owner's approval.

## Getting Started

### Prerequisites
- Node.js >= 20
- npm
- Docker & Docker Compose (for local database/Redis)

### Backend
```bash
cd apps/backend
npm install
cp .env.example .env   # edit values
npm run start:dev      # NestJS API on :3000
```

### Mobile
```bash
cd apps/mobile
npm install
npx expo start         # Expo dev server (iOS/Android simulator or Expo Go app)
```

### Local Services
```bash
docker compose up -d   # PostgreSQL + Redis
```

## Deliverables (per proposal)

1. Complete Android + iOS source code (shared codebase)
2. Complete backend source code
3. Database schema & migrations
4. API documentation
5. Automated test suite
6. Docker configuration
7. Production deployment configuration
8. Android APK/AAB + iOS IPA build configuration
9. Technical documentation

Store publication requires developer accounts, signing credentials, and platform review approval.
