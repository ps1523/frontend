# 🚀 Smart Helmet - Quick Start

## ⚡ FASTEST WAY TO RUN (One Click)

### Option 1: Batch File (Easiest)
```
Right-click: run_all.bat
Click: Run
```
Both servers start automatically! ✅

### Option 2: PowerShell
```powershell
.\run_all.ps1
```

---

## 📋 Manual Setup (First Time Only)

### 1️⃣ Create Virtual Environment
```powershell
# Navigate to helmet folder
cd "c:\Users\PS\OneDrive\Desktop\final _project\code\helmet"

# Create venv
python -m venv venv

# Activate it
.\venv\Scripts\Activate.ps1
```

### 2️⃣ Install Backend Dependencies
```powershell
cd backend
pip install -r requirements.txt
```

### 3️⃣ Install Frontend Dependencies
```powershell
cd ../frontend
npm install
```

---

## ▶️ Running Servers

### Terminal 1 - Run Backend
```powershell
cd backend
python server.py
```
✅ Backend ready at: http://localhost:5000

### Terminal 2 - Run Frontend
```powershell
cd frontend
npm start
```
✅ Frontend opens at: http://localhost:3000

---

## 🧪 Quick Test

Open browser and test:
```
http://localhost:3000        # Smart Helmet Dashboard
http://localhost:5000/api/health  # API Health Check
```

---

## 📊 Dashboard Features

| Feature | Action |
|---------|--------|
| **START** | Begin real-time monitoring |
| **STOP** | Pause monitoring |
| **RESET** | Clear data & restart |
| **DOWNLOAD LOG** | Export sensor data |

---

## 🔗 Key URLs

- Frontend Dashboard: `http://localhost:3000`
- Backend API: `http://localhost:5000/api`
- Health Check: `http://localhost:5000/api/health`
- Dashboard Data: `http://localhost:5000/api/dashboard`

---

## 📁 Key Files

| File | Purpose |
|------|---------|
| `backend/server.py` | Flask API server |
| `frontend/src/App.js` | React dashboard |
| `frontend/src/App.css` | Dashboard styling |
| `backend/requirements.txt` | Python dependencies |
| `frontend/package.json` | NPM dependencies |

---

## ⚡ Common Issues & Fixes

### "Port 5000 already in use"
```powershell
# Kill process on port 5000
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

### "Backend not responding in frontend"
- ✅ Ensure backend is running on port 5000
- ✅ Check firewall allows port 5000
- ✅ Refresh browser (Ctrl+R)

### "Python not found"
```powershell
# Install Python from Microsoft Store
# Or use: python3 -m venv venv
```

---

## 📞 Troubleshooting

| Problem | Solution |
|---------|----------|
| Backend won't start | Try: `python3 server.py` |
| Frontend can't connect | Make sure backend is running |
| Port conflicts | Kill process or use different port |
| Module not found | Run: `pip install -r requirements.txt` |

---

## ✅ Checklist

- [ ] Python virtual environment created (`venv` folder exists)
- [ ] Backend dependencies installed (`pip install -r requirements.txt`)
- [ ] Frontend dependencies installed (`npm install`)
- [ ] Backend running on port 5000
- [ ] Frontend running on port 3000
- [ ] Dashboard loading at http://localhost:3000
- [ ] START button works and updates data

---

## 🎯 Next Steps

1. Run both servers (use `run_all.bat` for easiest method)
2. Open browser to http://localhost:3000
3. Click START button
4. Watch real-time data update
5. Try STOP and RESET buttons

---

**Everything is set up! Just run the servers and enjoy! 🎉**
