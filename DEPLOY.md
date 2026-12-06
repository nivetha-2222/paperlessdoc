# Moving & Deploying Paperlessdoc

Paperlessdoc stores all invoices, customers, services, company settings, and signature/seal assets as JSON files in `DATA_DIR` (defaults to `./data`). Because it uses filesystem persistence, deploy it on a **Docker / persistent-volume host** rather than a read-only serverless host.

---

## 1. Push the Code to GitHub

1. Create a new **empty** repository on GitHub (do not initialize it with a README or `.gitignore`).
2. Link your local repository and push:
   ```bash
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```

> **Note:** Your local `data/` directory is excluded via `.gitignore` so private company, bank, and customer records are never pushed to GitHub.

---

## 2. Deploy Options

### Option A: Railway (with Persistent Volume)
1. Create a new project in Railway and select **Deploy from GitHub repo**.
2. Railway will automatically detect the `Dockerfile`.
3. Open the service **Settings / Volumes** and attach a persistent volume mounted at:
   ```
   /app/data
   ```
4. Set environment variable (already defaulted in `Dockerfile`):
   ```
   DATA_DIR=/app/data
   ```
5. Generate a public domain under **Settings → Networking**.

### Option B: Render (Docker + Persistent Disk)
1. Create a new **Web Service** on Render connected to your GitHub repo.
2. Choose **Docker** as the runtime.
3. Under **Disks**, add a persistent disk mounted at `/app/data`.
4. Deploy and open the generated `.onrender.com` URL.

### Option C: VPS / Local Server with Docker Compose
On any Linux/Windows server with Docker installed:
```bash
git clone https://github.com/<your-username>/<your-repo>.git
cd <your-repo>
docker compose up -d --build
```
- The app runs on `http://localhost:3000`.
- Data persists in the `paperlessdoc_data` Docker volume (or replace `paperlessdoc_data:/app/data` with `./data:/app/data` in `docker-compose.yml` to store files directly in a host folder).
- For public HTTPS access on a VPS, place Nginx or Caddy in front as a reverse proxy to port `3000`.
