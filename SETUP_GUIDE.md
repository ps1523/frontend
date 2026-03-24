# Smart Helmet Safety Monitoring System - Setup Guide

## 📋 Project Structure
```
helmet/
├── backend/
│   ├── server.py              # Flask backend API
│   ├── requirements.txt       # Python dependencies
│   └── .env.example          # Environment variables template
└── frontend/
    ├── package.json          # React dependencies
    ├── src/
    │   ├── App.js           # Main React component
    │   ├── App.css          # Dashboard styles
    │   └── index.js
    └── public/
```

## 🚀 Quick Start (Windows)

### Step 1: Set Up Backend Virtual Environment

Open PowerShell and navigate to the helmet directory:

```powershell
cd "c:\Users\PS\OneDrive\Desktop\final _project\code\helmet"
```

Create virtual environment:
```powershell
python3 -m venv venv
```

**If that doesn't work**, try activating Python from Microsoft Store:
```powershell
python -m venv venv
```

Activate the virtual environment:
```powershell
.\venv\Scripts\Activate.ps1
```

> If you get an execution policy error, run:
> ```powershell
> Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
> ```

### Step 2: Install Backend Dependencies

With venv activated:
```powershell
cd backend
pip install -r requirements.txt
```

Expected packages to install:
- Flask 2.3.2
- Flask-CORS 4.0.0
- pyserial 3.5
- python-dotenv 1.0.0

### Step 3: Run Backend Server

```powershell
python server.py
```

Expected output:
```
==================================================
Smart Helmet Safety Monitoring System
Backend Server v1.0
==================================================
Starting Flask server on http://localhost:5000
API Documentation: http://localhost:5000/api
==================================================
 * Running on http://127.0.0.1:5000
```

✅ Backend is now running on `http://localhost:5000`

### Step 4: Set Up Frontend (New Terminal)

Open a new PowerShell terminal and navigate to frontend:

```powershell
cd "c:\Users\PS\OneDrive\Desktop\final _project\code\helmet\frontend"
```

Install React dependencies:
```powershell
npm install
```

### Step 5: Run Frontend Server

```powershell
npm start
```

The frontend will automatically open at `http://localhost:3000`

---

## 🔗 API Endpoints

The backend provides the following REST API endpoints:

### Health Check
- **GET** `/api/health` - Check if backend is running

### Sensor Data
- **GET** `/api/dashboard` - Get all dashboard data
- **GET** `/api/sensors` - Get current sensor readings
- **GET** `/api/real-time-data` - Get historical data log
- **GET** `/api/alerts` - Get active alerts
- **GET** `/api/status` - Get system status

### System Control
- **POST** `/api/control/start` - Start monitoring
- **POST** `/api/control/stop` - Stop monitoring
- **POST** `/api/control/reset` - Reset system

---

## 📊 Frontend Features

The React dashboard includes:

✅ **Real-time Sensor Display**
- Temperature monitor with status
- Air Quality Index (AQI) display
- Vibration level detection

✅ **System Control**
- START/STOP/RESET buttons
- System status indicators
- Auto-refresh every 2 seconds

✅ **Data Logging**
- Real-time data table
- Alert notifications
- Historical data tracking

✅ **Responsive Design**
- Works on desktop, tablet, mobile
- Futuristic UI with cyan/gold theme

---

## 🔧 Configuration

### Backend Configuration (.env)

Copy `.env.example` to `.env` and configure:

```env
FLASK_ENV=development
FLASK_DEBUG=True
FLASK_APP=server.py
SERIAL_PORT=COM3        # Change if using different port
SERIAL_BAUD=9600        # Change if using different baud rate
```

### Frontend Configuration

The frontend connects to backend at: `http://localhost:5000/api`

To change the API URL, edit [frontend/src/App.js](frontend/src/App.js):

```javascript
const API_BASE_URL = 'http://localhost:5000/api';
```

---

## 🧪 Testing the Connection

### Test Backend Health
```powershell
curl http://localhost:5000/api/health
```

Expected response:
```json
{
  "status": "healthy",
  "service": "Smart Helmet Backend API",
  "version": "1.0.0"
}
```

### Test Dashboard Data
```powershell
curl http://localhost:5000/api/dashboard
```

### Start Monitoring
```powershell
curl -X POST http://localhost:5000/api/control/start
```

---

## ⚠️ Demo Mode

If the Arduino/Serial device is not connected:
- The backend runs in **demo mode**
- It generates random sensor data
- All features work normally
- Connect real hardware anytime to use actual sensor data

---

## 🆘 Troubleshooting

### Backend won't start
```powershell
# Kill process on port 5000
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

### Frontend can't connect to backend
- Ensure backend is running on port 5000
- Check firewall settings
- Verify browser console for CORS errors

### Virtual environment not activating
```powershell
# Try alternative activation
venv\Scripts\Activate.bat

# Or run Python directly
venv\Scripts\python.exe server.py
```

### Python not found
1. Install Python from microsoft.com/store
2. Or download from python.org
3. Add Python to PATH in System Environment Variables

---

## 📝 Project Files Modified

1. **backend/server.py** - Complete Flask API with sensor data handling
2. **backend/requirements.txt** - Python dependencies
3. **frontend/src/App.js** - React component with API integration
4. **frontend/src/App.css** - Complete dashboard styling
5. **frontend/src/index.css** - Global styles

---

## 🎯 Next Steps

1. ✅ Backend running on port 5000
2. ✅ Frontend running on port 3000
3. ✅ Real-time data updates every 2 seconds
4. ✅ Click START button to begin monitoring
5. ✅ Data is stored in real-time data table

---

## 📞 Support

For issues or questions:
1. Check the browser console (F12) for errors
2. Check the terminal where backend is running
3. Review the API documentation at `/api` endpoints
4. Ensure both servers are running (ports 3000 and 5000)

---

**Happy Monitoring! 🚀⛑️**
