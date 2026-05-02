# DOA-LLM Detection System

**DOA-Enhanced Hybrid Framework for Detecting LLM Generated Content in Educational Tasks**

A full-stack MERN application that detects whether content is AI-generated or human-written using traditional and DOA-optimized ML/DL models.

---

## 🚀 Quick Start

### 1. Install all dependencies

```bash
# From the root folder
npm run install-all
```

This installs packages for root, server, and client.

### 2. Configure MongoDB (Optional)

Copy the example env file and update with your MongoDB Atlas URI:

```bash
cp server/.env.example server/.env
```

Edit `server/.env`:
```
MONGO_URI=mongodb+srv://<your-user>:<your-password>@cluster0.xxxxx.mongodb.net/doa-llm-db
JWT_SECRET=your_super_secret_key
PORT=5000
```

> **Note:** The app works in **demo mode** without MongoDB — predictions won't be saved to the database but all other features work normally.

### 3. Run the full application

```bash
npm start
```

This uses `concurrently` to start:
- 🔵 Backend on `http://localhost:5000`
- 🟢 Frontend on `http://localhost:3000` (opens automatically in browser)

---

## 📁 Project Structure

```
DOA-LLM-Detection-System/
├── package.json              ← Root: concurrently scripts
├── README.md
│
├── server/
│   ├── package.json
│   ├── index.js              ← Express server entry
│   ├── .env                  ← Environment variables
│   ├── .env.example
│   ├── middleware/
│   │   └── auth.js           ← JWT middleware
│   ├── models/
│   │   ├── User.js           ← User schema
│   │   └── Prediction.js     ← Prediction schema
│   └── routes/
│       ├── auth.js           ← /api/auth/signup, /api/auth/login
│       └── predict.js        ← /api/predict, /api/predictions
│
└── client/
    ├── package.json
    ├── public/
    │   └── index.html
    └── src/
        ├── App.js            ← Router + routes
        ├── index.js
        ├── index.css         ← Global styles
        ├── context/
        │   └── AuthContext.js  ← Auth state (login/logout)
        ├── hooks/
        │   └── useApi.js       ← Custom API hook
        ├── components/
        │   ├── Navbar.js       ← Navigation bar
        │   ├── ProtectedRoute.js
        │   └── ResultCard.js   ← Detection result display
        └── pages/
            ├── Login.js
            ├── Signup.js
            ├── Home.js         ← Dashboard
            ├── Traditional.js  ← Traditional method page
            ├── DOAOptimized.js ← DOA optimized page
            └── DetectionPage.js ← Shared detection form
```

---

## 🔌 API Endpoints

| Method | Route | Auth | Description |
|--------|-------|------|-------------|
| POST | `/api/auth/signup` | No | Register new user |
| POST | `/api/auth/login` | No | Login user |
| POST | `/api/predict` | Yes | Run detection |
| GET | `/api/predictions` | Yes | Get user history |

---

## 🧠 Models Available

**Machine Learning:** SVM, LR (Logistic Regression), KNN, RF (Random Forest), GNB (Gaussian Naive Bayes)

**Deep Learning:** GRU, LSTM, BiLSTM, BiGRU, TextCNN, BERT

---

## ✦ DOA vs Traditional Accuracy

| Model | Traditional | DOA Optimized |
|-------|------------|---------------|
| SVM   | 78–88%     | 88–95%        |
| BERT  | 87–94%     | 94–99%        |
| BiLSTM| 85–93%     | 93–98%        |

---

## 🛠 Tech Stack

- **Frontend:** React 18, React Router v6, Custom Hooks, Context API
- **Backend:** Node.js, Express 4, JWT Auth, bcryptjs
- **Database:** MongoDB Atlas + Mongoose
- **Dev Tools:** nodemon, concurrently
