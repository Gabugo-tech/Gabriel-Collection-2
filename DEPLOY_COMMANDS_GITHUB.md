# Ready-to-run git & CLI commands (tailored)

Repo: https://github.com/Gabugo-tech/Gabriel-Collection-2

Notes: you said you don't have a custom domain yet — these commands use Vercel's default domain.

1) From your local project root (if you haven't pushed yet)

```bash
# if you don't have the repo locally, clone it
git clone https://github.com/Gabugo-tech/Gabriel-Collection-2.git
cd Gabriel-Collection-2

# create a branch for the deployment changes
git checkout -b deploy/vercel-render

# stage the deployment files I added
git add frontend/vercel.json frontend/DEPLOY_VERCEL.md backend/DEPLOY_BACKEND.md backend/render.yaml DEPLOY_SUMMARY.md DEPLOY_COMMANDS_GITHUB.md

git commit -m "chore: add deployment configs and docs for Vercel (frontend) and Render/Railway (backend)"

# if your local repo doesn't have origin set, add it (safe to run — will fail if already set)
git remote add origin https://github.com/Gabugo-tech/Gabriel-Collection-2.git || true

# push the branch
git push -u origin deploy/vercel-render
```

2) Open a Pull Request (use GitHub web UI, or use `gh` if installed)

```bash
# with GitHub CLI (recommended if installed)
gh pr create --fill --base main --head deploy/vercel-render --title "Add deployment configs for Vercel/Render" --body "Adds Vercel build config and backend deploy docs."
```

3) Deploy backend to Render (quick)

Use the Render dashboard: New → Web Service → connect this repo and set the Root directory to `backend`.
Start command: `npm start`.
Add these environment variables in Render (replace values):

```
MONGODB_URI="<your_mongo_uri>"
JWT_SECRET="<your_jwt_secret>"
CORS_ORIGIN="https://<your-frontend>.vercel.app"
```

After Render deploys, copy the HTTPS service URL (e.g. `https://your-backend.onrender.com`).

4) (Alternative) Deploy backend with Railway CLI

```bash
npm i -g railway
cd backend
railway login
railway init
railway up
railway variables set MONGODB_URI "<your_mongo_uri>"
railway variables set JWT_SECRET "<your_jwt_secret>"
railway variables set CORS_ORIGIN "https://<your-frontend>.vercel.app"
```

5) Set `NEXT_PUBLIC_API_URL` and deploy frontend to Vercel

Via Vercel dashboard: Import the repo, set the project root to `frontend` and add an Environment Variable:

- Key: `NEXT_PUBLIC_API_URL`
- Value: `https://<your-backend-domain>/api` (use the Render/Railway URL you copied)

Or with the Vercel CLI:

```bash
npm i -g vercel
cd frontend
vercel login
vercel --prod
vercel env add NEXT_PUBLIC_API_URL production https://your-backend-domain/api
vercel env add NEXT_PUBLIC_API_URL preview https://your-backend-domain/api
```

6) Test

```bash
# backend health check
curl https://your-backend-domain/api/health

# open the Vercel frontend URL provided after deploy
```

If you'd like, I can now:
- create a Pull Request title/body draft (I already added the branch commands file above), or
- walk you through running each command interactively and help troubleshoot any errors you paste here.
