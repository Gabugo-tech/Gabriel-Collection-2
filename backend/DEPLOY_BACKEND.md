
# Deploying the backend API

This file contains concrete steps to deploy the backend to Render or Railway and then configure the frontend `NEXT_PUBLIC_API_URL` on Vercel.

Required environment variables (examples):
- `MONGODB_URI` — MongoDB connection string
- `JWT_SECRET` — JWT signing secret
- `CORS_ORIGIN` — allowed origin for CORS (e.g. `https://your-frontend.vercel.app`)
- Any DB credentials or 3rd-party keys used by the app

A. Render (recommended quick path)

1. Push your repo to GitHub (if not already).
2. On Render, click "New" → "Web Service" → connect your GitHub repo.
3. For the root path set the subdirectory to `backend`.
4. Build & start commands:
   - Build command: leave empty or `npm install` (Render will install dependencies by default).
   - Start command: `npm start` (the project has `start: node src/server.js`).
5. Add the environment variables in Render's dashboard under Environment.
6. Deploy — Render will give you a public HTTPS URL (e.g. `https://your-backend.onrender.com`).

Optional: include `render.yaml` (example below) at the repo root to codify the service for Render.

B. Railway (CLI quick deploy)

1. Install Railway CLI: `npm i -g railway`
2. From repo root:
```bash
cd backend
railway login
railway init   # create a new project or link to an existing one
railway up     # deploys the service
```
3. Set environment variables:
```bash
railway variables set MONGODB_URI "<your_mongo_uri>"
railway variables set JWT_SECRET "<your_jwt_secret>"
railway variables set CORS_ORIGIN "https://your-frontend.vercel.app"
```
4. Railway will provide a service URL (https). Use that as the API base.

C. Configure frontend on Vercel

Once you have the backend URL (for example `https://your-backend.onrender.com`), set the frontend `NEXT_PUBLIC_API_URL` to the backend's API base (append `/api` if your routes are under `/api`):

Via Vercel Dashboard:
- Open the frontend project settings → Environment Variables → add `NEXT_PUBLIC_API_URL` with value `https://your-backend.onrender.com/api` for Production (and Preview if needed).

Via Vercel CLI:
```bash
cd frontend
vercel env add NEXT_PUBLIC_API_URL production https://your-backend.onrender.com/api
vercel env add NEXT_PUBLIC_API_URL preview https://your-backend.onrender.com/api
```

D. Health check & test

- After backend deploy, call `/api/health` to confirm: `curl https://your-backend.onrender.com/api/health`
- After setting `NEXT_PUBLIC_API_URL`, trigger a frontend redeploy or go to Vercel Dashboard and re-deploy the latest commit.

E. Security notes

- Never commit secrets to the repo. Use provider environment variables.
- Ensure `CORS_ORIGIN` is set to your frontend domain in production.

