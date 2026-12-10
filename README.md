# Bihar STET 2026 Score Calculator
Independent, unofficial raw-score calculator. React/Vite + FastAPI + PyMuPDF. No database or AI API. Supports text-based response sheets; rejects missing or unsupported answer fields rather than guessing. Final key changes and normalization are not predicted.

## Run locally (Windows PowerShell)
Terminal 1:
```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\python -m pip install -r requirements.txt
.\.venv\Scripts\python -m uvicorn app.main:app --reload
```
Terminal 2:
```powershell
cd frontend
npm install
npm run dev
```
Open http://localhost:5173. API docs: http://localhost:8000/docs.

## Test
From backend: python -m pytest -q. From frontend: npm run build.

## Deployment
Backend root backend; start uvicorn app.main:app --host 0.0.0.0 --port $PORT. Set CORS_ORIGINS to frontend URL. Frontend root frontend, build npm run build, output dist, VITE_API_URL to backend URL. Apply request size limits and rate limiting at hosting proxy before public launch. Do not log request bodies. No persistent upload storage; multipart handling may use temporary files. Never commit original candidate PDFs.

## Scoring
UR 75, BC 68.25, EBC 63.75, SC/ST/Female/PwD 60. One mark per correct answer, no negative marking. Verify against applicable official BSEB rules before public release.
## Limitations
Paper I and additional shifts need validation. Multi-answer/revised/dropped question formats are rejected pending validation. Hindi UI is partial. No official final result claim.
