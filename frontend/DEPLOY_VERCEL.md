# Deploying the frontend to Vercel

This document explains how to deploy the Next.js frontend on Vercel and configure the required environment variables.

Prerequisites:
- A Vercel account (https://vercel.com)
- The project pushed to a Git provider (GitHub/GitLab/Bitbucket) or access to the local repo to use the Vercel CLI

Quick deploy (Git integration):
1. Push the repository to GitHub.
2. Go to Vercel and import the project from GitHub.
3. In Project Settings -> Environment Variables add `NEXT_PUBLIC_API_URL` with the full backend URL (e.g. `https://api.yourdomain.com/api`).
   - Add the value for Preview and Production environments as needed.
4. Vercel will detect Next.js and run `npm run build` automatically.

Deploy via Vercel CLI:
```bash
npm i -g vercel
cd frontend
vercel login
vercel --prod
```

Set environment variables with the CLI:
```bash
vercel env add NEXT_PUBLIC_API_URL production https://api.yourdomain.com/api
vercel env add NEXT_PUBLIC_API_URL preview https://staging-api.yourdomain.com/api
```

Notes:
- The frontend reads the backend base URL from `NEXT_PUBLIC_API_URL` ([next.config.js](next.config.js#L1)).
- If you prefer the frontend to proxy `/api/*` requests to your backend, add a `routes` rewrite in `vercel.json` pointing `/api/(.*)` to your backend domain.
- Deploying the backend is required if you want a live API; the frontend will otherwise point to `http://localhost:5000/api` (development default).
