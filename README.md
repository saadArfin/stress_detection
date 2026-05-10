# Stress Detection

Inference-only web app for text-based stress detection.

## Backend

Place the trained artifacts in `backend/artifacts`:

- `mpnet_contrastive_ft/`
- `xgb_pair_extra.json`
- `scaler_pair.pkl`
- `config.json`
- `feature_schema.json`

Run:

```bash
cd backend
python -m venv .venv
.venv\Scripts\python -m pip install -r requirements.txt
.venv\Scripts\python -m uvicorn app.main:app --reload
```

Git Bash:

```bash
cd backend
python -m venv .venv
.venv/Scripts/python -m pip install -r requirements.txt
.venv/Scripts/python -m uvicorn app.main:app --reload
```

Docker:

```bash
cd backend
docker build -t stress-detection-backend .
docker run --rm -p 8000:8000 -e STRESS_FRONTEND_ORIGIN=http://localhost:3000 stress-detection-backend
```

Make sure Docker Desktop is running before `docker build`.
For deployment platforms that provide a dynamic port, the container reads `PORT`.
Set `STRESS_FRONTEND_ORIGIN` to your deployed frontend URL.

## Frontend

Run:

```bash
cd frontend
npm.cmd install
npm.cmd run dev
```

Open `http://localhost:3000`.
