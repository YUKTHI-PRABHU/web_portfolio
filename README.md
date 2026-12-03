# 🌟 Yukthi - Professional Full-Stack Portfolio

A modern, high-performance portfolio website engineered with a **React 19** frontend and a **Python 3 / FastAPI** backend with an integrated SQLite database.

---

## 🚀 Tech Stack

| Layer | Technology | Key Highlights |
| :--- | :--- | :--- |
| **Frontend** | **React 19 & Vite** | Lightning-fast HMR, glassmorphic UI, responsive layouts |
| **Styling** | **Modern CSS3 Design System** | Dark / Light theme toggle with `localStorage` persistence, fluid typography |
| **Icons** | **Lucide Icons & Custom SVG** | Crisp vector iconography & authentic brand badges |
| **Backend** | **Python 3.12 & FastAPI** | High-throughput asynchronous REST API, auto-generated Swagger UI |
| **Data Validation** | **Pydantic v2** | Strict request schema validation & type safety |
| **Database** | **SQLite** | Zero-configuration local database for contact submissions & analytics |

---

## ⚡ Quick Start

### Option 1: One-Click Launch (Windows)
Double-click:
```bash
start-all.bat
```
This automatically launches both the **Python FastAPI Backend** and the **React Frontend** in parallel.

---

### Option 2: Run Individually

#### 1. Start the Python Backend
```bash
cd backend
# The virtual environment is pre-configured at backend/venv
.\venv\Scripts\python.exe -m uvicorn main:app --reload --port 8000
```
- **Backend API URL:** `http://127.0.0.1:8000`
- **Interactive Swagger Docs:** `http://127.0.0.1:8000/docs`
- **ReDoc Documentation:** `http://127.0.0.1:8000/redoc`

#### 2. Start the React Frontend
```bash
cd frontend
npm run dev
```
- **Portfolio App URL:** `http://localhost:5173`

---

## 📂 Project Architecture

```text
Port_web/
├── backend/
│   ├── venv/                 # Python virtual environment
│   ├── main.py               # FastAPI application with CORS and routing
│   ├── models.py             # Pydantic data models for requests & responses
│   ├── database.py           # SQLite connection, migration, and query logic
│   ├── data.py               # Configurable portfolio content (bio, skills, projects)
│   ├── requirements.txt      # Python dependencies (fastapi, uvicorn, pydantic)
│   └── portfolio.db          # Auto-generated SQLite database
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx         # Sticky glassmorphic nav + theme toggle + API badge
│   │   │   ├── Hero.jsx           # Animated typing hero + code visual + CTA buttons
│   │   │   ├── About.jsx          # Bio story + interactive counter cards + traits
│   │   │   ├── Skills.jsx         # Categorized technical skills + progress bars
│   │   │   ├── Projects.jsx       # Category-filtered project gallery + live demo links
│   │   │   ├── ProjectModal.jsx   # Architectural case study deep-dive modal
│   │   │   ├── Experience.jsx     # Chronological work history & education timeline
│   │   │   ├── Services.jsx       # Client offerings & consulting capabilities
│   │   │   ├── Contact.jsx        # Validated form connected directly to Python API
│   │   │   ├── MessagesModal.jsx  # Admin viewer for SQLite contact submissions
│   │   │   ├── Icons.jsx          # Vector SVGs for GitHub, LinkedIn, Twitter/X
│   │   │   └── Footer.jsx         # Responsive footer + back-to-top button
│   │   ├── api.js                 # Unified API client with automatic offline fallback
│   │   ├── App.jsx                # Main application state & modal coordinator
│   │   ├── App.css                # Polished component-level styling
│   │   ├── index.css              # Design tokens (dark/light mode, gradients, blur)
│   │   └── main.jsx               # React entry point
│   ├── index.html                 # HTML shell with meta tags & custom SVG favicon
│   └── package.json               # NPM scripts and dependencies
│
├── start-all.bat                  # One-click Windows starter for both services
├── start-backend.bat              # Convenience script to start Python FastAPI
├── start-frontend.bat             # Convenience script to start Vite dev server
└── README.md                      # Documentation & customization guide
```

---

## 🎨 Key Features

1. **Dual-Theme Engine (Dark & Light Mode)**
   - Dark theme enabled by default with cyber-slate background, neon cyan, emerald, and purple glowing accents.
   - Light theme with crisp slate-50 backgrounds and readable high-contrast typography.
   - User preference saved automatically in browser `localStorage`.

2. **Live Python API & Offline Fallback Mode**
   - The React frontend automatically probes the Python backend on startup.
   - If the backend is running, the green **"API Live"** badge lights up in the navigation bar.
   - If the backend is stopped or deployed as static HTML, the frontend seamlessly switches to fallback local content with zero broken links or UI errors!

3. **Built-in Contact Message Inbox Viewer**
   - Click the **API Live** pill or the **"Open SQLite Inbox"** button in the contact section to open the built-in message viewer modal and review submissions in real time.

4. **Interactive Case Studies (Project Modals)**
   - Click any project card's "View Case Study" or "Details & Architecture" to open a detailed modal showing architecture highlights, technologies used, and direct GitHub/Live Demo links.

---

## 🛠️ How to Customize Your Portfolio

### 1. Update Your Profile Information
Open [`backend/data.py`](file:///c:/Users/Asus01/Desktop/yukthi/Port_web/backend/data.py) and modify:
- `name`: Your display name
- `title` & `subtitles`: Roles shown in the typing typewriter effect
- `bio`: Short elevator pitch
- `socialLinks`: Your GitHub, LinkedIn, and Twitter profiles
- `skills`: Add or remove skills with proficiency percentages
- `projects`: Add your real-world projects, screenshots, and live URLs
- `experience`: Your employment history and education

### 2. Update Fallback Data (For Static Deployments)
If deploying the frontend to static hosts like Vercel or GitHub Pages, update [`frontend/src/api.js`](file:///c:/Users/Asus01/Desktop/yukthi/Port_web/frontend/src/api.js) so the fallback data matches your information in `data.py`.

---

## 🚢 Deployment Guide

### Deploying Frontend to Vercel or Netlify
1. Run `cd frontend && npm run build`.
2. Connect your Git repository to **Vercel** or **Netlify**.
3. Set build command: `npm run build` and publish directory: `dist`.
4. (Optional) Set `API_BASE_URL` environment variable pointing to your deployed backend.

### Deploying Backend to Render / Railway / Fly.io
1. Push the `backend/` directory to GitHub.
2. Create a Python Web Service on **Render** or **Railway**.
3. Set start command:
   ```bash
   uvicorn main:app --host 0.0.0.0 --port $PORT
   ```
4. The service will automatically provide a live HTTPS URL with interactive `/docs`.
