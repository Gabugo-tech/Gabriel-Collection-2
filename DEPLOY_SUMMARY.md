# Deployment summary — what I changed and how to deploy

Summary of changes I made in the repository to prepare for hosting:

- Added `frontend/vercel.json` to configure Vercel builds for the Next.js app.
- Added `frontend/DEPLOY_VERCEL.md` with step-by-step Vercel instructions.
- Added `backend/DEPLOY_BACKEND.md` with detailed Render and Railway deployment steps and Vercel env examples.
- Added `backend/render.yaml` (example manifest) for Render imports.

Files to review:
- `frontend/package.json` — contains `build`/`start` scripts used by Vercel.
- `frontend/next.config.js` — reads `NEXT_PUBLIC_API_URL` (must be set in Vercel).
- `backend/package.json` — contains `start` script (`npm start`) used by hosts.
- `backend/src/server.js` — listens on `process.env.PORT` and exposes `/api/health`.

Step-by-step actions for you (copy & run the commands locally on your machine):

1) Push repository to GitHub (if not already)

```powershell
cd "path\to\investment-platform"
git init                       # if not already a git repo
git add .
git commit -m "Prepare project for deployment"
# Create a GitHub repo, then add remote and push:
git remote add origin https://github.com/<your-username>/<repo-name>.git
git branch -M main
git push -u origin main
```

2) Deploy backend to Render (recommended) via Git import

- Go to https://dashboard.render.com → New → Web Service → Connect GitHub → select repo.
- Set the Root directory to `backend`.
- Build command: leave blank (Render runs `npm install`) or use `npm install`.
- Start command: `npm start` (already in `backend/package.json`).
- Add environment variables in Render settings:
  - `MONGODB_URI` = your MongoDB connection string
  - `JWT_SECRET` = your JWT secret
  - `CORS_ORIGIN` = https://<your-frontend>.vercel.app
- Deploy and copy the service URL (e.g. `https://your-backend.onrender.com`).

Alternative: Deploy to Railway quickly via CLI

```powershell
npm i -g railway
cd backend
railway login
railway init
railway up
# then set envs
railway variables set MONGODB_URI "<your_mongo_uri>"
railway variables set JWT_SECRET "<your_jwt_secret>"
railway variables set CORS_ORIGIN "https://your-frontend.vercel.app"
```

3) Verify backend health endpoint

```powershell
curl https://your-backend-domain/api/health
# should return: { "status": "OK" }
```

4) Deploy frontend to Vercel

Option A — Vercel dashboard (simplest):
- Go to https://vercel.com/import → connect your GitHub repo → project root: `frontend`.
- In Project Settings → Environment Variables add `NEXT_PUBLIC_API_URL` = `https://your-backend-domain/api` (Production and Preview as needed).
- Vercel will detect Next.js and build automatically.

Option B — Vercel CLI

```powershell
npm i -g vercel
cd frontend
vercel login
vercel --prod
# Set env vars
vercel env add NEXT_PUBLIC_API_URL production https://your-backend-domain/api
vercel env add NEXT_PUBLIC_API_URL preview https://your-backend-domain/api
```

5) Test the live site

- Visit the Vercel-provided frontend URL. The frontend will call `NEXT_PUBLIC_API_URL` for API requests.
- Check browser devtools network tab for failing calls and ensure CORS is configured (see `CORS_ORIGIN`).

What I couldn't do for you (requires your credentials / local actions)

- I cannot push the repo to your GitHub, log into your Render/Railway/Vercel accounts, or run CLI auth flows on your machine.

If you want, I can:
- Prepare a branch and commit these changes and a ready-to-push commit message.
- Generate the exact commands with your repo name and domains filled in if you provide them.
- Walk you through each CLI step via chat while you run the commands and paste output.
