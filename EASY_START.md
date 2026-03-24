╔════════════════════════════════════════════════════════════════╗
║        SMART HELMET DASHBOARD - QUICK START GUIDE              ║
║          One-Click Run - Backend & Frontend Together           ║
╚════════════════════════════════════════════════════════════════╝

⚡ FASTEST WAY TO RUN (Windows):
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Option 1: Double-Click (RECOMMENDED - NO ERROR!)
  📁 Go to: helmet/
  🖱️  Double-click: START_SMART.bat
  ✅ Waits for server ready, no "localhost error"!

Option 2: PowerShell
  📂 Open PowerShell in helmet/ folder
  ⌨️  Paste: powershell -ExecutionPolicy Bypass -File run_all.ps1
  ✅ All servers start with colored output

Option 3: Command Prompt
  📂 Open CMD in helmet/ folder
  ⌨️  Type: run_all.bat
  ✅ Both servers launch

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

⭐ WHAT'S THE DIFFERENCE?

  START_SMART.bat (Recommended):
  ✓ Automatically installs missing packages
  ✓ Waits for server to be READY before opening browser
  ✓ NO "localhost error" on first load!
  ✓ Shows "Waiting for server..." status message
  ✓ BEST for first-time setup

  run_all.bat (Simple):
  ✓ Fast startup
  ✓ Shows frontend compilation in real-time
  ✓ May show "localhost error" briefly while loading
  ✓ Refreshes automatically when ready

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🌐 WHAT HAPPENS WHEN YOU RUN:

  1️⃣  Backend Server Launches
     • Python Flask API on http://localhost:5000
     • Listens for sensor data
     • Opens in new terminal window

  2️⃣  Frontend Server Launches
     • React Dashboard on http://localhost:3000
     • Compiles your code
     • Opens second terminal window

  3️⃣  Browser Auto-Opens
     • Dashboard appears at http://localhost:3000
     • Ready to monitor your smart helmet!

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📋 WHAT YOU'LL SEE:

  Backend Terminal:
  ✓ (Shows Flask server running on port 5000)
  ✓ API endpoints ready
  ✓ Listening for sensor connections

  Frontend Terminal:
  ✓ React compiling assets
  ✓ Webpack building bundle
  ✓ Development server on 3000
  ✓ Shows compilation time

  Browser:
  ✓ Dashboard opens automatically
  ✓ Purple/Teal/Yellow space-center design
  ✓ All sensors and diagnostics visible

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🛑 HOW TO STOP:

  Close the terminal windows:
  • Backend Terminal → Close the window
  • Frontend Terminal → Close the window
  
  Or press: Ctrl+C in each terminal

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

⚠️  FIRST TIME SETUP (If needed):

  If run_all.bat doesn't work:
  
  1. Open PowerShell as Administrator
  2. Go to: cd "path\to\helmet"
  3. Create backend virtual environment:
     python -m venv backend\venv
  
  4. Install backend dependencies:
     backend\venv\Scripts\activate
     pip install Flask flask-cors pyserial
  
  5. Install frontend dependencies:
     cd frontend
     npm install
     cd ..
  
  6. Run: python run_all.bat or run_all.ps1

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🔧 PORTS USED:

  ✓ Backend: http://localhost:5000
  ✓ Frontend: http://localhost:3000
  
  If ports are busy:
  • Close other applications using these ports
  • Or modify port in backend/server.py (line ~200)
  • Or modify port in frontend by setting PORT=3001 before npm start

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

💡 TIPS:

  ✓ First frontend load takes 30-60 seconds (compiling)
  ✓ Browser will auto-refresh when code changes
  ✓ Both servers stay running until you close them
  ✓ Edit code while servers run - changes auto-apply!
  ✓ Check browser console (F12) for errors

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📞 TROUBLESHOOTING:

  "localhost refused to connect" (ERROR)
  → This is NORMAL on first load - React is still compiling
  → Solution 1: Wait 30-60 seconds and refresh browser manually
  → Solution 2: Use START_SMART.bat instead (waits automatically)
  → Solution 3: Check if npm packages installed: cd frontend && npm install

  "Port already in use"
  → Find process using port: netstat -ano | findstr :3000
  → Kill it or restart computer

  "npm not found"
  → Install Node.js from nodejs.org

  "Python not found"  
  → Install Python from python.org

  "Command not recognized"
  → Make sure you're in the helmet\ folder

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

✨ YOU'RE ALL SET! JUST DOUBLE-CLICK START_SMART.bat AND GO! ✨

╔════════════════════════════════════════════════════════════════╗
║  START_SMART.bat = No errors, auto-installs, waits for ready   ║
║  For more help, check the README.md or SETUP_GUIDE.md         ║
╚════════════════════════════════════════════════════════════════╝
