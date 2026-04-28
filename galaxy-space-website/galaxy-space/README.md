# 🚀 Galaxy Explorer — Space Interactive Website for Kids

A full-stack, animated, kid-friendly space exploration website built with **React (Vite)**, **Node.js/Express**, and **MongoDB**.

---

## 🌌 Project Features

| Page | Description |
|------|-------------|
| 🏠 **Home** | Animated galaxy background, shooting stars, floating planets, fact ticker |
| 🪐 **Planets** | All 8 planets + Sun + Moon with flip cards, orbital diagram, search/filter |
| 📡 **Contact** | Glassmorphism form, MongoDB storage, form validation, success animation |
| 👽 **Chatbot** | Alien chatbot "Zorbax" with space knowledge base, quick questions, typing indicator |

---

## 📁 Project Structure

```
galaxy-space/
├── frontend/                   # React + Vite frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar/         # Navigation (NavLink + hamburger menu)
│   │   │   ├── StarField/      # CLASS component — canvas star animation
│   │   │   ├── PlanetCard/     # Flip card with planet info + facts
│   │   │   ├── ChatMessage/    # Individual chat bubble (left/right)
│   │   │   └── LoadingSpinner/ # Orbit animation loader
│   │   ├── pages/
│   │   │   ├── Home.jsx        # Landing page with hero + features
│   │   │   ├── About.jsx       # Solar system explorer
│   │   │   ├── Contact.jsx     # Contact form → MongoDB
│   │   │   └── Chatbot.jsx     # Alien chatbot page
│   │   ├── services/
│   │   │   └── api.js          # All Axios API calls
│   │   ├── styles/
│   │   │   └── global.css      # Global CSS variables + animations
│   │   ├── App.jsx             # Router setup
│   │   └── main.jsx            # Entry point
│   ├── index.html
│   ├── vite.config.js          # Vite + proxy config
│   └── package.json
│
├── backend/                    # Node.js + Express backend
│   ├── config/
│   │   └── database.js         # MongoDB connection (Mongoose)
│   ├── models/
│   │   ├── Contact.js          # Contact form schema
│   │   └── ChatLog.js          # Chat history schema
│   ├── routes/
│   │   ├── contact.js          # POST/GET /api/contact
│   │   └── chat.js             # POST /api/chat (knowledge base)
│   ├── server.js               # Express server entry point
│   ├── .env.example            # Environment variables template
│   └── package.json
│
└── README.md
```

---

## ⚙️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend Framework** | React 18 + Vite |
| **Language** | JavaScript (JSX) |
| **Styling** | CSS Modules |
| **Routing** | React Router v6 |
| **HTTP Requests** | Axios |
| **Backend** | Node.js + Express 4 |
| **Database** | MongoDB + Mongoose |
| **Animation** | CSS Keyframes + Canvas API |

---

## 🚀 Getting Started (VS Code)

### Prerequisites

Make sure you have these installed:
- **Node.js** v18+ → [nodejs.org](https://nodejs.org)
- **MongoDB** (local) → [mongodb.com/try/download/community](https://www.mongodb.com/try/download/community)
- **VS Code** → [code.visualstudio.com](https://code.visualstudio.com)

Check your versions:
```bash
node --version    # should be v18+
npm --version     # should be 8+
mongod --version  # should be 6+
```

---

### Step 1 — Clone / Open the Project

Open VS Code, then open the `galaxy-space` folder.

Open two terminals in VS Code (Terminal → New Terminal, then split it).

---

### Step 2 — Set Up the Backend

In **Terminal 1**:

```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Copy environment file
cp .env.example .env

# Start MongoDB (in a new terminal or as a service)
# On Mac/Linux:
mongod --dbpath /data/db
# On Windows (run as administrator):
# mongod --dbpath C:\data\db

# Start the backend server
npm run dev
```

You should see:
```
🌌 ================================
🚀  GALAXY EXPLORER BACKEND
🌌 ================================
✅  Server running on port 5000
✅  MongoDB Connected: localhost
```

---

### Step 3 — Set Up the Frontend

In **Terminal 2**:

```bash
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Start the development server
npm run dev
```

You should see:
```
  VITE v5.x.x  ready in xxx ms

  ➜  Local:   http://localhost:3000/
```

---

### Step 4 — Open the Website

Open your browser and go to:
```
http://localhost:3000
```

🎉 **That's it! Your Galaxy Explorer website is live!**

---

## 🔗 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/health` | Backend health check |
| `POST` | `/api/contact` | Submit contact form |
| `GET` | `/api/contact` | Get all contacts |
| `POST` | `/api/chat` | Send message to chatbot |

### Test with curl:
```bash
# Health check
curl http://localhost:5000/api/health

# Submit contact
curl -X POST http://localhost:5000/api/contact \
  -H "Content-Type: application/json" \
  -d '{"name":"Astronaut","email":"space@galaxy.com","message":"Hello from space!"}'

# Chat with Zorbax
curl -X POST http://localhost:5000/api/chat \
  -H "Content-Type: application/json" \
  -d '{"message":"Tell me about Saturn"}'
```

---

## 🎨 Design System

### Colors
```css
--deep-space:    #020611   /* Main background */
--nebula-pink:   #ff2d78   /* Accent / highlights */
--cosmic-cyan:   #00f5ff   /* Primary interactive */
--alien-green:   #39ff14   /* Chatbot accent */
--star-gold:     #ffd700   /* Stars / headings */
```

### Fonts
- **Fredoka One** — Display headings (kid-friendly, rounded)
- **Nunito** — Body text (legible, friendly)
- **Orbitron** — Tech labels (space-themed monospace)

---

## 🧩 Component Architecture

### Functional Components
- `Navbar`, `Home`, `About`, `Contact`, `Chatbot`, `PlanetCard`, `ChatMessage`, `LoadingSpinner`

### Class Component (Required)
- `StarField` — Uses `React.Component` with `componentDidMount`/`componentWillUnmount` lifecycle for Canvas animation

### Nested Components
- `Navbar` → `NavItem`
- `Home` → `FloatingPlanet`, `StatBadge`, `FeatureCard`, `FactTicker`
- `About` → uses `PlanetCard` which contains `Stat`
- `Contact` → `FormField`, `SuccessMessage`, `InfoCard`

---

## 🌐 MongoDB Atlas (Cloud) Setup

To use cloud MongoDB instead of local:

1. Go to [mongodb.com/atlas](https://www.mongodb.com/atlas) and create a free account
2. Create a free M0 cluster
3. Add your IP to the allowlist
4. Create a database user
5. Get your connection string
6. Update `backend/.env`:
```
MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/galaxy-explorer
```

---

## 🎓 Learning Points

| Concept | Where to Find It |
|---------|-----------------|
| Class Component | `StarField/StarField.jsx` |
| Canvas Animation | `StarField/StarField.jsx` |
| CSS Modules | Every `*.module.css` file |
| React Router | `App.jsx` + `Navbar.jsx` |
| Axios API calls | `services/api.js` |
| Mongoose Models | `backend/models/` |
| Express Routes | `backend/routes/` |
| Form Validation | `Contact.jsx` |
| Local State | `useState` in every page |
| Effects | `useEffect` in multiple files |
| Custom Hooks pattern | `FactTicker` in `Home.jsx` |
| Glassmorphism CSS | `Contact.jsx` + `Chatbot.jsx` |

---

## 🐛 Troubleshooting

**Port already in use:**
```bash
# Kill process on port 5000
npx kill-port 5000
# Kill process on port 3000
npx kill-port 3000
```

**MongoDB connection failed:**
- Make sure `mongod` is running
- Check your `.env` `MONGODB_URI` value
- The app still works without MongoDB (chatbot uses client-side fallback)

**npm install fails:**
```bash
npm install --legacy-peer-deps
```

---

## 🌟 Bonus Features Included

- ✅ Loading animations (orbit spinner)
- ✅ Planet flip cards (click interaction)
- ✅ Shooting star CSS animations
- ✅ Animated canvas starfield
- ✅ Mobile responsive design
- ✅ Fact ticker with transitions
- ✅ Search + filter for planets
- ✅ Typing indicator for chatbot
- ✅ Quick question shortcuts
- ✅ Form validation with error messages
- ✅ Success animation after form submit

---

Built with 💙 for young space explorers everywhere! 🚀🌌
