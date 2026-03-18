# 🤖 AI Resume Analyzer — React + Node.js + Gemini

A high-end, full-stack AI resume analyzer with animated React UI, real-time analysis, radar charts, bar charts, and a prioritized action plan.

## 📁 Project Structure

```
resume-analyzer-react/
├── src/
│   ├── App.jsx                  ← Root app with page routing
│   ├── index.js                 ← Entry point
│   ├── styles/global.css        ← Animations & global styles
│   └── components/
│       ├── LandingPage.jsx      ← Upload UI with drag & drop
│       ├── LoaderOverlay.jsx    ← Animated analysis loader
│       ├── ResultsPage.jsx      ← Full results dashboard
│       ├── ScoreRing.jsx        ← Animated SVG score ring
│       └── AnimatedBar.jsx      ← Animated progress bar
├── public/index.html
├── package.json
├── .env                         ← REACT_APP_API_URL
└── backend/
    ├── server.js                ← Express + Gemini API
    ├── package.json
    └── .env.example             ← Copy to .env, add API key
```

## 🚀 Setup (Step by Step)

### Step 1 — Get FREE Gemini API Key
1. Go to: https://aistudio.google.com/app/apikey
2. Sign in with Google
3. Click "Create API Key"
4. Copy the key

### Step 2 — Start Backend
```bash
cd backend
npm install
cp .env.example .env
# Open .env, replace "your_gemini_api_key_here" with your key
npm run dev
# ✅ Backend running at http://localhost:5000
```

### Step 3 — Start React Frontend
```bash
# In the root folder (resume-analyzer-react/)
npm install
npm start
# ✅ Opens at http://localhost:3000
```

## ✨ Features
| Feature | Details |
|---|---|
| Drag & Drop Upload | PDF and TXT support, 5MB max |
| Animated Loader | Step-by-step progress with icons |
| Overall Score Ring | Animated SVG ring with glow |
| ATS Score | Separate ATS compatibility score |
| Radar Chart | 5-axis skills visualization |
| Section Scores | Animated bars for each resume section |
| Job Match Chart | Horizontal bar chart by role |
| Strengths & Weaknesses | Color-coded tags |
| Missing Keywords | Keyword gap analysis |
| Action Plan | Prioritized High/Medium/Low improvements |
| Tabbed Dashboard | Overview / Sections / Jobs / Actions |
| Dark Theme | Premium dark UI with glow effects |

## 🛠 Tech Stack
| Layer | Technology |
|---|---|
| Frontend | React 18, Framer Motion, Recharts |
| Drag & Drop | react-dropzone |
| Notifications | react-hot-toast |
| HTTP Client | Axios |
| Backend | Node.js, Express.js |
| AI | Google Gemini 1.5 Flash |
| PDF Parsing | pdf-parse |
| Fonts | Clash Display, Cabinet Grotesk |

## 🌐 Deploy for Free
**Backend → Render.com**
1. Push backend folder to GitHub
2. Create Web Service on render.com
3. Add GEMINI_API_KEY in Environment Variables
4. Copy deployed URL

**Frontend → Vercel**
1. Push root folder to GitHub  
2. Import on vercel.com
3. Set env var: REACT_APP_API_URL = your Render backend URL
4. Deploy

## 📝 Resume Description (copy-paste this)
> "Built a full-stack AI Resume Analyzer using React 18, Node.js, Express, and Google Gemini 1.5 Flash API. Features PDF parsing, ATS compatibility scoring, radar chart visualization, job-role match analysis, and a prioritized improvement action plan — with animated UI built using Framer Motion and Recharts."
