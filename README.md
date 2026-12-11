# ResumePulse — Resume Scanner, ATS Score & Company Fit Analyzer

A full-stack web application that scans uploaded resumes (**PDF**, **DOCX**, **TXT**, **MD**) or pasted text, scores overall resume quality (`0–100%`), performs an **ATS Compatibility Audit**, identifies best-fit company types, fetches **live active jobs & internships**, and lets signed-in users save and compare two resume versions.

## Run Locally (and Share on Your Wi-Fi / LAN)

```bash
npm install
npm start
```

The server binds to `0.0.0.0:3000`, so:
- Open **http://localhost:3000** on your computer.
- Open the printed **LAN Access URL** (e.g. `http://192.168.x.x:3000`) from phones or other devices on the same Wi-Fi network.

## Make It Publicly Available to Everyone Online (Deploy to Render / Railway / Docker)

### Option 1: Deploy to Render (Free Tier / Blueprint)
1. Push this folder (`resume-analyzer`) to a GitHub repository.
2. Go to [render.com](https://render.com) → **New +** → **Blueprint** (or **Web Service**) and connect your repo.
3. Render automatically reads `render.yaml` (uses Node.js 24+, runs `npm install` and `node src/server.js`, and persists SQLite at `/app/data/resumepulse.db`).
4. Share your public `https://your-app.onrender.com` URL with anyone!

### Option 2: Deploy with Docker / Railway / Fly.io
A production `Dockerfile` is included:

```bash
docker build -t resumepulse .
docker run -p 3000:3000 -v resumepulse_data:/app/data resumepulse
```

## Run Tests

```bash
npm test
```
