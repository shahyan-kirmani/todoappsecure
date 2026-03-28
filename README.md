# Secure Todo App

A secure full-stack Todo application built with **Next.js**, **TypeScript**, **Drizzle ORM**, and **SQLite**.

This app allows users to:

- Sign up
- Sign in
- Create tasks
- View their own tasks
- Mark tasks complete/incomplete
- Delete tasks

The main security feature of this project is that **task titles are encrypted before being stored in the database** and **decrypted only on the server when displayed in the UI**.

---

# Tech Stack

- **Next.js**
- **TypeScript**
- **Drizzle ORM**
- **SQLite**
- **Tailwind CSS / custom styling**
- **Zod**
- **Mock auth with signed httpOnly session cookies**

---

# Features

- User sign up
- User sign in
- User sign out
- Session-based authentication
- Per-user task isolation
- Encrypted task titles in database
- Create / read / update / delete tasks
- Local SQLite database
- Drizzle Studio support for viewing data

---

# Security Notes

- Task titles are encrypted using **AES-256-GCM**
- The encryption key never leaves the server
- Sensitive data is stored encrypted at rest
- Users can only access their own tasks
- Sessions use signed **httpOnly cookies**
- Passwords are stored as hashes, not plaintext

---

# Project Structure

````txt
secure-todo-app/
├─ src/
│  ├─ app/
│  │  ├─ api/
│  │  │  ├─ auth/
│  │  │  │  ├─ sign-in/
│  │  │  │  │  └─ route.ts
│  │  │  │  ├─ sign-up/
│  │  │  │  │  └─ route.ts
│  │  │  │  └─ sign-out/
│  │  │  │     └─ route.ts
│  │  │  └─ tasks/
│  │  │     ├─ route.ts
│  │  │     └─ [id]/
│  │  │        └─ route.ts
│  │  ├─ sign-in/
│  │  │  └─ page.tsx
│  │  ├─ sign-up/
│  │  │  └─ page.tsx
│  │  ├─ dashboard/
│  │  │  └─ page.tsx
│  │  ├─ layout.tsx
│  │  └─ page.tsx
│  │
│  ├─ components/
│  │  ├─ sign-in-form.tsx
│  │  ├─ sign-up-form.tsx
│  │  └─ dashboard-client.tsx
│  │
│  ├─ db/
│  │  ├─ index.ts
│  │  └─ schema.ts
│  │
│  ├─ lib/
│  │  ├─ auth.ts
│  │  ├─ crypto.ts
│  │  ├─ env.ts
│  │  ├─ session.ts
│  │  ├─ tasks.ts
│  │  └─ validators.ts
│
├─ drizzle.config.ts
├─ package.json
├─ .env.example
└─ README.md

Requirements

Before running the project, make sure you have:

Node.js 18+ installed
npm installed

Check with:
node -v
npm -v

Installation

1. Extract the project

Unzip the project folder and open terminal inside it.

Example:cd secure-todo-app


2. Install dependencies

Run: npm install

Environment Setup

3. Create .env file

Copy .env.example to .env


4. Generate encryption key

Run this command: node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
This will output a base64 key.

Copy that value.


5. Update .env

Open .env and set values like this:

DATABASE_URL=./sqlite.db
ENCRYPTION_KEY_BASE64=PASTE_YOUR_GENERATED_KEY_HERE
SESSION_SECRET=your-long-random-session-secret

Important

ENCRYPTION_KEY_BASE64 must decode to exactly 32 bytes.

If it is wrong, task creation will fail.

Database Setup

6. Create the local database

run: npm run db:push

This will:

read your Drizzle schema
create the SQLite database file
create required tables


Run the App
7. Start development server

Run: npm run dev




# How to View the ORM Locally

In this project, **Drizzle ORM** is used to manage and access the SQLite database.

You cannot “see the ORM” like a separate app, but you can view the database that Drizzle is managing by using **Drizzle Studio**.

---

## View database locally with Drizzle Studio

Run this command inside your project folder:

```bash
npm run db:studio

http://local.drizzle.studio

````
