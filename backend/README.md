# AI Companion — Backend API

Backend foundation built with **Node.js**, **Express 5**, **TypeScript**, **MongoDB Atlas / Mongoose**, **Zod**, **JWT**, and **bcrypt**.

## Folder Structure

```text
backend/
  src/
    config/         # Environment validation and MongoDB connection lifecycle
    controllers/    # Request handlers (auth, health)
    middleware/     # JWT auth, Zod validation, request logging, 404 & error handlers
    models/         # Mongoose schemas (User, Companion, Conversation, Message)
    routes/         # Express route registration under /api
    services/       # Business logic (authentication & user serialization)
    tests/          # Automated integration tests (mongodb-memory-server + supertest)
    utils/          # Consistent JSON envelopes, AppError, JWT & bcrypt helpers
    validators/     # Zod request schemas
    app.ts          # Express application setup
    server.ts       # Server startup and graceful shutdown
  .env.example
  .gitignore
  package.json
  tsconfig.json
```

## Environment Variables

Copy `.env.example` to `.env` inside `backend/` (never commit `.env`):

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster-url>/<database>?retryWrites=true&w=majority
JWT_SECRET=replace_with_a_strong_random_secret_key
JWT_EXPIRES_IN=7d
CLIENT_ORIGIN=http://localhost:8081
```

- `PORT`: HTTP server port (defaults to `5000`).
- `NODE_ENV`: `development`, `test`, or `production`.
- `MONGODB_URI`: MongoDB Atlas connection string (`mongodb+srv://...` or `mongodb://...`).
- `JWT_SECRET`: Signing secret for Bearer JWTs (at least 16 characters; use a 32+ character random string in production).
- `JWT_EXPIRES_IN`: Token lifetime (for example `7d`, `24h`, or seconds).
- `CLIENT_ORIGIN`: Comma-separated allowed CORS origins (for example Expo web/dev URLs).

## Database Models

- **User**: `name`, `username` (unique), `email` (unique), `passwordHash` (`select: false`), `avatar`, `bio`, `relationshipGoal`, `interests`, `vipPlan`, `onboardingCompleted`, `createdAt`, `updatedAt`
- **Companion**: `name`, `slug` (unique), `avatar`, `gallery`, `bio`, `personality`, `interests`, `category`, `isActive`, `createdAt`, `updatedAt`
- **Conversation**: `userId` (`ref: 'User'`), `companionId` (`ref: 'Companion'`), `lastMessage`, `lastMessageAt`, `unreadCount`, `createdAt`, `updatedAt` with unique `{ userId, companionId }` index
- **Message**: `conversationId` (`ref: 'Conversation'`), `senderType`, `content`, `messageType`, `isRead`, `createdAt`

## Implemented Endpoints

- `GET /api/health` — Service & database connection status
- `POST /api/auth/register` — Register a new user, hash password with `bcrypt`, return sanitized user + JWT
- `POST /api/auth/login` — Authenticate user with email/password, return sanitized user + JWT
- `GET /api/auth/me` — Fetch the authenticated user (`Authorization: Bearer <token>`)
- `POST /api/auth/logout` — Stateless logout confirmation

All responses use a consistent envelope:

```json
{
  "success": true,
  "message": "...",
  "data": {}
}
```

## Running Locally

```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your MongoDB Atlas URI and JWT_SECRET
npm run dev
```

Production build & start:

```bash
cd backend
npm run typecheck
npm run build
npm start
```

## Testing

Run the automated integration tests (uses `mongodb-memory-server` + `supertest`, no live Atlas cluster required):

```bash
cd backend
npm test
```

## Manual API Checks (`curl`)

```bash
# 1. Health check
curl http://localhost:5000/api/health

# 2. Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d "{\"name\":\"Maya Lin\",\"email\":\"maya@example.com\",\"password\":\"StrongPass123\"}"

# 3. Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"maya@example.com\",\"password\":\"StrongPass123\"}"

# 4. Protected profile lookup
curl http://localhost:5000/api/auth/me \
  -H "Authorization: Bearer <YOUR_JWT_TOKEN>"

# 5. Logout
curl -X POST http://localhost:5000/api/auth/logout
```
