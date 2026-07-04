# Sehat Dost — Backend

A free **AI Healthcare Awareness** chatbot backend for rural India, powered by **Google Gemini 2.5 Flash**.

> ⚠️ **Sehat Dost is NOT a hospital, NOT telemedicine, and NOT a doctor.**
> It never diagnoses diseases and never prescribes medicines.
> It ONLY spreads healthcare awareness in simple language (Hindi, English, Hinglish).

---

## ✨ Features

- **Stateless** — no database, no sessions. Deploy anywhere.
- **Google Gemini 2.5 Flash** via the official `@google/genai` SDK.
- **Strict JSON output** enforced by a response schema.
- **Multilingual** — replies in the user's language (Hindi / English / Hinglish).
- **Emergency detection** — flags chest pain, stroke, breathing difficulty, etc.
- **Production-ready security** — Helmet, CORS, rate limiting, input validation, global error handling.
- Clean, modular architecture.

---

## 🧱 Tech Stack

- Node.js (>= 18)
- Express.js
- Google Gemini 2.5 Flash (`@google/genai`)
- dotenv, cors, helmet, express-rate-limit, morgan

---

## 📁 Project Structure

```
backend/
├── package.json
├── server.js
├── .env.example
├── .gitignore
├── README.md
├── routes/
│   └── chat.js
├── controllers/
│   └── chatController.js
├── services/
│   └── geminiService.js
├── prompts/
│   └── sehatPrompt.js
├── middleware/
│   ├── errorHandler.js
│   ├── validateRequest.js
│   └── rateLimiter.js
└── utils/
    └── responseFormatter.js
```

---

## 🚀 Installation

```bash
# 1. Go into the backend folder
cd backend

# 2. Install dependencies
npm install
```

---

## 🔐 Environment Variables

Copy `.env.example` to `.env` and fill in the values:

```bash
cp .env.example .env
```

```env
# Google Gemini API key (required) — https://aistudio.google.com/app/apikey
GEMINI_API_KEY=your_api_key_here

# Port the server listens on (optional, defaults to 5000)
PORT=5000

# Allowed CORS origins ("*" or comma-separated list)
CORS_ORIGIN=*
```

| Variable                | Required | Default        | Description                                  |
| ----------------------- | -------- | -------------- | -------------------------------------------- |
| `GEMINI_API_KEY`        | ✅ Yes   | —              | Google Gemini API key.                       |
| `PORT`                  | No       | `5000`         | Server port.                                 |
| `CORS_ORIGIN`           | No       | `*`            | Allowed origins for CORS.                    |
| `RATE_LIMIT_WINDOW_MS`  | No       | `900000`       | Rate limit window in ms (15 minutes).        |
| `RATE_LIMIT_MAX`        | No       | `60`           | Max requests per window per IP.              |

---

## 🖥️ Running Locally

```bash
# Development (auto-reload with nodemon)
npm run dev

# Production
npm start
```

Server starts at: `http://localhost:5000`

---

## 📡 API Reference

### `GET /`

Health/status check.

**Response `200 OK`**

```json
{
  "status": "online",
  "project": "Sehat Dost"
}
```

---

### `POST /chat`

Send a health-related message and receive structured awareness guidance.

**Request Body**

```json
{
  "message": "I have fever since yesterday."
}
```

**Response `200 OK`**

```json
{
  "output": {
    "title": "Fever awareness",
    "severity": "low",
    "possible_conditions": ["Common viral infection", "Seasonal flu"],
    "prevention": ["Drink clean water", "Rest well", "Wash hands often"],
    "home_care": ["Take rest", "Stay hydrated", "Use a cool damp cloth"],
    "doctor_visit": true,
    "emergency": false,
    "summary": "Your fever is likely mild. Rest, drink fluids, and see a doctor if it does not improve."
  }
}
```

**Validation Error `400 Bad Request`**

```json
{
  "error": {
    "message": "The \"message\" field is required.",
    "status": 400
  }
}
```

---

## 🧪 Quick Test with cURL

```bash
# Status
curl http://localhost:5000/

# Chat
curl -X POST http://localhost:5000/chat \
  -H "Content-Type: application/json" \
  -d '{"message":"I have fever since yesterday."}'
```

---

## ⚛️ React Frontend Usage

```js
async function askSehatDost(message) {
  const res = await fetch("http://localhost:5000/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message }),
  });

  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error?.message || "Request failed");
  }

  const data = await res.json();
  return data.output; // { title, severity, possible_conditions, ... }
}
```

---

## ☁️ Deployment

The backend is **stateless** and runs without modification on Render, Railway, or a VPS.
Set `GEMINI_API_KEY` (and optionally `PORT`, `CORS_ORIGIN`) in the platform's environment settings.

### Render

1. Create a new **Web Service** from your repo.
2. **Build Command:** `npm install`
3. **Start Command:** `npm start`
4. Add environment variable `GEMINI_API_KEY`.
5. Render provides `PORT` automatically — the app reads it.

### Railway

1. Create a new project from your repo.
2. Railway auto-detects Node and runs `npm start`.
3. Add environment variable `GEMINI_API_KEY`.
4. `PORT` is injected automatically.

### VPS (Ubuntu example)

```bash
# Install Node 18+ and clone your repo, then:
cd backend
npm install
cp .env.example .env   # add your GEMINI_API_KEY

# Run with a process manager
npm install -g pm2
pm2 start server.js --name sehat-dost
pm2 save
pm2 startup
```

Put Nginx in front as a reverse proxy to serve on port 80/443 (optional but recommended).

---

## 🛡️ Safety Notice

Sehat Dost provides **general health awareness only**. It does not diagnose conditions or prescribe medicines. Always consult a qualified doctor for medical concerns, and seek **immediate** medical attention in an emergency.

---

## 📄 License

MIT
