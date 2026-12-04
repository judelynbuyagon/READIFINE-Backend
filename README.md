# READEFINE Backend

Express API for READEFINE. Supabase handles authentication and learner data; Gemini powers answer checking.

## Setup

```bash
npm install
npm run dev
```

Requires Node 20+. Configure `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_SECRET_KEY`,
`CORS_ORIGIN`, `GEMINI_API_KEY`, and optionally `GEMINI_MODEL` in the environment.
The frontend production origin is `https://readefine-self.vercel.app`.

Run `sql/progress.sql` in the Supabase SQL Editor after backing up existing data.

## Deploying

Deploy this directory to Vercel. Set all environment variables in the Vercel project settings.
Deploy `READIFINE-Frontend` separately; its `vercel.json` rewrites `/api/*` to this backend.

## Endpoints

| Method | Path | Description |
|---|---|---|
| GET | `/api/health` | Health check |
| POST | `/api/auth/signup` | Create an account |
| POST | `/api/auth/login` | Sign in |
| GET | `/api/chapters` | List published chapters |
| GET/POST | `/api/progress` | Read or save learner progress |
| POST | `/api/exam/check` | Check an answer with Gemini |
