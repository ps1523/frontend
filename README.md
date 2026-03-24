# 🎓 Smart Helmet Safety Monitoring System

A real-time  worker safety monitoring system with temperature, air quality, and vibration sensors.

## 🖼️ Dashboard Features

- **Real-Time Monitoring** - Live sensor data with auto-refresh
- **Temperature Tracking** - Thermal monitoring with status indicators
- **Air Quality Index** - Environmental air quality monitoring
- **Vibration Detection** - Impact and movement detection
- **Alert System** - Critical notifications and warnings
- **Data Logging** - Historical data tracking and export
- **System Controls** - START/STOP/RESET functionality
- **Responsive UI** - Works on desktop, tablet, and mobile

## 🏗️ Project Structure

```
helmet/
├── backend/
│   ├── server.py              # Flask REST API
│   ├── requirements.txt       # Python dependencies
│   └── .env.example          # Configuration template
│
├── frontend/
│   ├── src/
│   │   ├── App.js           # Main React component
│   │   ├── App.css          # Dashboard styles
│   │   ├── index.js
│   │   └── setupTests.js
│   ├── public/
│   ├── package.json         # NPM dependencies
│   └── README.md
│
├── run_all.bat              # Quick launcher (Windows)
├── run_all.ps1              # Quick launcher (PowerShell)
├── QUICK_START.md           # Quick reference guide
├── SETUP_GUIDE.md           # Detailed setup instructions
└── README.md                # This file
```

## 🚀 Quick Start

### Fastest Method (One Click)

**Windows Batch:**
```bash
run_all.bat
```

**PowerShell:**
```powershell
.\run_all.ps1
```

### Manual Setup

1. **Create Virtual Environment:**
```powershell
python -m venv venv
.\venv\Scripts\Activate.ps1
```

2. **Install Backend:**
```powershell
cd backend
pip install -r requirements.txt
python server.py
```

3. **Install & Run Frontend (New Terminal):**
```powershell
cd frontend
npm install
npm start
```

4. **Open Dashboard:**
```
http://localhost:3000
```

## 🔌 Technology Stack

### Backend
- **Python 3.x** - Programming language
- **Flask 2.3.2** - Web framework
- **Flask-CORS 4.0.0** - Cross-origin requests
- **pyserial 3.5** - Serial communication
- **python-dotenv 1.0.0** - Environment configuration

### Frontend
- **React 18** - UI library
- **CSS3** - Styling with gradients and animations
- **Fetch API** - Async HTTP requests
- **ES6+ JavaScript** - Modern JavaScript

## 📡 API Endpoints

### Health & Status
- `GET /api/health` - Backend health check
- `GET /api/status` - System status
- `GET /api/dashboard` - All dashboard data

### Sensor Data
- `GET /api/sensors` - Current readings
- `GET /api/real-time-data` - Historical log
- `GET /api/alerts` - Active alerts

### System Control
- `POST /api/control/start` - Start monitoring
- `POST /api/control/stop` - Stop monitoring
- `POST /api/control/reset` - Reset system

## 📊 Dashboard Components

| Component | Purpose |
|-----------|---------|
| Device Connection | Serial port status indicator |
| Temperature Sensor | Real-time temperature with gauge |
| Air Quality | AQI measurement and status |
| Vibration Sensor | Impact detection and level |
| Alerts Panel | Critical notifications |
| Real-Time Data Table | Historical sensor log |
| System Control | START/STOP/RESET buttons |
| Sensor Status | Individual sensor health |

## 🧪 Testing the System

### Test Backend
```bash
curl http://localhost:5000/api/health
```

### Test Dashboard Connection
```bash
curl http://localhost:5000/api/dashboard
```

### Start Monitoring
```bash
curl -X POST http://localhost:5000/api/control/start
```

## ⚙️ Configuration

### Backend (.env)
```env
FLASK_ENV=development
FLASK_DEBUG=True
SERIAL_PORT=COM3
SERIAL_BAUD=9600
```

### Frontend (App.js)
```javascript
const API_BASE_URL = 'http://localhost:5000/api';
```

## 📝 Features Implemented

✅ Flask REST API with 8 endpoints
✅ Real-time sensor data streaming
✅ React dashboard with auto-refresh
✅ Complete responsive UI design
✅ System control buttons (START/STOP/RESET)
✅ Real-time data logging
✅ Alert notifications
✅ Error handling and loading states
✅ Demo mode (when hardware not connected)
✅ CORS enabled for frontend-backend communication
✅ Virtual environment setup
✅ One-click launcher scripts

## 🎨 Dashboard Theme

- **Primary Colors**: Cyan (#00d4ff), Gold (#ffc800), Green (#00ff00)
- **Background**: Dark blue gradient
- **Design**: Futuristic, professional tech dashboard
- **Animations**: Smooth transitions, glowing effects
- **Responsive**: Mobile-first design

## 🔧 Development & Deployment

### Development Mode
```powershell
python server.py  # Backend with debug enabled
npm start         # Frontend with hot reload
```

### Production Build (Frontend)
```powershell
npm run build
```

## 📤 Data Export

Click "DOWNLOAD LOG" button to export:
- Real-time sensor readings
- Timestamps
- System status
- Alert history

## ⚠️ Known Limitations

- Serial device (COM3) is optional - runs in demo mode if not connected
- Max 10 entries in real-time data table (for performance)
- CORS enabled for localhost only
- Data is not persisted (in-memory only)

## 🐛 Troubleshooting

See [SETUP_GUIDE.md](SETUP_GUIDE.md) for detailed troubleshooting.

## 📞 Support

For help:
1. Check [QUICK_START.md](QUICK_START.md)
2. Review [SETUP_GUIDE.md](SETUP_GUIDE.md)
3. Check browser console (F12) for frontend errors
4. Check terminal output for backend errors

## 📄 License

This project is for educational purposes.

## 👨‍💻 Authors

Created for Smart Helmet Safety Monitoring System project.

---

## 🎯 Getting Started NOW

1. **Run:** `run_all.bat` (or `run_all.ps1`)
2. **Wait:** Both servers start automatically
3. **Open:** http://localhost:3000
4. **Click:** START button
5. **Monitor:** Real-time sensor data!

**Happy Monitoring! 🚀⛑️**
