# Secure Todo App

A production-minded take-home project built with **Next.js**, **TypeScript**, **Drizzle ORM**, and **SQLite**. Task titles are stored in the database in **encrypted form** and decrypted only on the server before being displayed to the signed-in user.

## Stack

- Next.js App Router
- TypeScript
- Drizzle ORM
- SQLite
- Mock authentication with signed `httpOnly` cookie sessions
- AES-256-GCM encryption for task names
- Zod validation

## Why mock auth?

The test explicitly allows BetterAuth **or** mocked authentication. I chose a secure mock flow so the project stays focused on the key requirements:

- signed-in user flow
- task ownership enforcement
- encryption at rest
- clean folder structure and separation of concerns

The session implementation is server-checked, cookie-based, and avoids weak client-only auth.

## Project Structure

```txt
src/
  app/
    api/
      auth/
      tasks/
    dashboard/
    sign-in/
  components/
  db/
  lib/
```

## Security Approach

### Encryption

Task names are encrypted using **AES-256-GCM** in `src/lib/crypto.ts`.

For each task title, the app stores:

- `titleEncrypted`
- `iv`
- `authTag`

This provides both confidentiality and tamper detection.

### Key handling

The encryption key is read from `ENCRYPTION_KEY_BASE64` in the environment and is never exposed to the browser.

### Authentication and authorization

- Users sign in through `/api/auth/sign-in`
- A signed `httpOnly` cookie is issued
- Every task route checks the active session
- Every task operation is scoped to the authenticated `userId`

## Local Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Create environment file

```bash
cp .env.example .env
```

Then replace the example values.

Generate a 32-byte base64 key with Node:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

Example `.env`:

```env
DATABASE_URL=./sqlite.db
ENCRYPTION_KEY_BASE64=YOUR_32_BYTE_BASE64_KEY
SESSION_SECRET=replace-this-with-a-long-random-secret
```

### 3. Push the schema to SQLite

```bash
npm run db:push
```

### 4. Start the app

```bash
npm run dev
```

Open the app at `http://localhost:3000`.

## Demo Credentials

The app auto-seeds a demo user on first run:

- Email: `demo@example.com`
- Password: `demo1234`

## API Overview

### `POST /api/auth/sign-in`
Creates a signed session cookie.

### `POST /api/auth/sign-out`
Clears the session.

### `GET /api/tasks`
Returns the authenticated user’s tasks after decrypting them server-side.

### `POST /api/tasks`
Validates the title, encrypts it, and stores it.

### `PATCH /api/tasks/:id`
Updates task completion status only if the task belongs to the current user.

### `DELETE /api/tasks/:id`
Deletes a task only if it belongs to the current user.

## Architecture Choices

- **App Router** keeps UI and route handlers in one coherent structure.
- **Drizzle ORM** provides typed schema and query logic with minimal overhead.
- **SQLite** keeps setup fast and matches the take-home requirement.
- **Application-layer encryption** makes the security requirement explicit and easy to audit.
- **Cookie-based mock auth** keeps the solution simple while still being server-validated.

## Trade-offs

- I used secure mock authentication instead of BetterAuth to reduce setup complexity and keep the submission focused on the core test requirements.
- Encrypted task titles are not directly searchable in plaintext. That trade-off is expected with encryption at rest unless additional searchable-encryption strategies are introduced.
- SQLite is ideal for this take-home scope, but a production multi-tenant version would likely move to PostgreSQL.

## What is stored in the DB?

A task row stores encrypted data like this:

- `title_encrypted`: ciphertext in base64
- `iv`: random IV in base64
- `auth_tag`: GCM auth tag in base64
- `completed`: boolean
- timestamps

So the database never stores the raw task title in plaintext.

## Suggested Production Improvements

- Replace mock auth with BetterAuth or another production auth system
- Add rate limiting and audit logs
- Add CSRF protection strategy if needed for broader form flows
- Add key rotation support
- Add unit/integration tests
- Add pagination and activity history
