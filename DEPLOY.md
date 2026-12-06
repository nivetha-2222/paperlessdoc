# Deploying Paperlessdoc

Paperlessdoc supports **two storage modes automatically**:
- **Cloud Database Mode (`DATABASE_URL` or `POSTGRES_URL` set):** Stores all records in PostgreSQL (auto-creates the `documents` table on first request—no manual migrations needed). Ideal for **100% free serverless hosting on Vercel**.
- **Local File Mode (default when no DB env var is set):** Stores JSON files in `DATA_DIR` (defaults to `./data`). Ideal for local development or Docker with a persistent volume.

---

## Option 1: 100% Free Deployment — Vercel + Neon Postgres (Recommended)

Both **Vercel (Hobby)** and **Neon (Free Tier)** have free plans that require no credit card.

### Step 1: Import Project on Vercel
1. Go to [vercel.com](https://vercel.com) and sign in with **GitHub**.
2. Click **Add New → Project** and import **`nivetha-2222/paperlessdoc`**.
3. Click **Deploy** (your first deploy succeeds right away; next you'll attach the free database so saves persist).

### Step 2: Attach Free Neon Postgres Database
1. Inside your Vercel project dashboard, open the **Storage** tab (or **Marketplace**).
2. Click **Create Database** → choose **Neon** (Serverless Postgres, **Free** plan).
3. Connect it to your `paperlessdoc` project. Vercel automatically sets `DATABASE_URL` / `POSTGRES_URL` in your project's Environment Variables.
4. Go to **Deployments** → open the latest deployment menu (`⋯`) → **Redeploy** so the running app picks up the new `DATABASE_URL` environment variable.

### Step 3: Verify
Open your `.vercel.app` URL:
- Save your company details in **Settings** (`/settings`) — the `documents` table is created automatically on the first request.
- Create/upload a signature or seal in **Assets** (`/assets`).
- Create an invoice (`/invoices/new`) and click **Download PDF**.

---

## Option 2: Free Docker / Render Web Service (with External Free Postgres)
If you deploy the `Dockerfile` on **Render**'s free tier (or **Hugging Face Spaces** Docker SDK), add a `DATABASE_URL` environment variable pointing to a free **Neon** or **Supabase** Postgres database so data is preserved across container restarts.

---

## Option 3: VPS / Self-Hosted Docker (Local JSON Files)
On any Linux or Windows server with Docker installed:
```bash
git clone https://github.com/nivetha-2222/paperlessdoc.git
cd paperlessdoc
docker compose up -d --build
```
- Runs on `http://localhost:3000`.
- Data persists locally in the `paperlessdoc_data` Docker volume (`/app/data`).
