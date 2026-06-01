# Quant AI

Quant AI is a full-stack AI web app for mathematics, science, engineering, finance, economics, data analysis, research, coding, stock analysis, and exam preparation.

It includes:

- Next.js frontend
- FastAPI backend
- OpenAI API integration
- Demo fallback response when OpenAI billing/quota is unavailable
- PWA manifest for mobile installation
- Modes for SAT, ACT, GRE, GMAT, LSAT, MCAT, Olympiads, AP Exams, WAEC, JAMB, IGCSE, A-Level, mathematics, finance, statistics, economics, science, engineering, data science, research, file analysis, and stock analysis

---

## Local Setup

### 1. Backend

Open PowerShell:

```powershell
cd backend
py -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
copy .env.example .env
notepad .env
```

Add your OpenAI key:

```text
OPENAI_API_KEY=sk-proj-your-key-here
```

Run:

```powershell
uvicorn main:app --reload --port 8000
```

Test:

```text
http://127.0.0.1:8000/docs
```

---

### 2. Frontend

Open another PowerShell:

```powershell
cd frontend
npm install
copy .env.local.example .env.local
npm run dev -- --port 3002
```

Open:

```text
http://localhost:3002
```

Dashboard:

```text
http://localhost:3002/dashboard
```

---

## Deployment

### Backend on Render

Root directory:

```text
backend
```

Build command:

```text
pip install -r requirements.txt
```

Start command:

```text
uvicorn main:app --host 0.0.0.0 --port $PORT
```

Environment variable:

```text
OPENAI_API_KEY=your_openai_api_key_here
```

---

### Frontend on Vercel

Root directory:

```text
frontend
```

Environment variable:

```text
NEXT_PUBLIC_API_URL=https://your-render-backend-url.onrender.com
```

Deploy.

---

## PWA Mobile Installation

After deployment:

### Android Chrome

Open the deployed site, tap the three-dot menu, then tap **Add to Home Screen**.

### iPhone Safari

Open the deployed site, tap Share, then tap **Add to Home Screen**.

---

## Notes

The backend includes a fallback demo response. If your OpenAI quota is inactive, the app still works and confirms that frontend-backend communication is successful.
