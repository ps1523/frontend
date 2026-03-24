import React, { useState, useEffect, useRef } from 'react';
import './App.css';

const API_BASE_URL = 'http://localhost:5000/api';

// Device Illustration Component
function DeviceIllustration() {
  return (
    <svg width="200" height="200" viewBox="0 0 200 200" style={{ filter: 'drop-shadow(0 0 20px rgba(0, 204, 255, 0.5))' }}>
      {/* Helmet Main Body */}
      <ellipse cx="100" cy="80" rx="50" ry="55" fill="rgba(0, 102, 255, 0.3)" stroke="#0066ff" strokeWidth="2" />
      {/* Helmet Top */}
      <path d="M 60 70 Q 60 30 100 25 Q 140 30 140 70" fill="rgba(0, 204, 255, 0.2)" stroke="#00ccff" strokeWidth="2" />
      {/* Visor */}
      <ellipse cx="100" cy="75" rx="35" ry="25" fill="rgba(0, 255, 136, 0.1)" stroke="#00ff88" strokeWidth="2" />
      {/* Sensor Points */}
      <circle cx="75" cy="60" r="5" fill="#ff6600" />
      <circle cx="125" cy="60" r="5" fill="#ff6600" />
      <circle cx="100" cy="95" r="5" fill="#00ccff" />
      {/* Connection Lines */}
      <line x1="75" y1="60" x2="75" y2="110" stroke="#ff6600" strokeWidth="1" opacity="0.5" />
      <line x1="125" y1="60" x2="125" y2="110" stroke="#ff6600" strokeWidth="1" opacity="0.5" />
      <line x1="100" y1="95" x2="100" y2="145" stroke="#00ccff" strokeWidth="1" opacity="0.5" />
      {/* Strap */}
      <path d="M 70 110 Q 70 140 100 145 Q 130 140 130 110" fill="none" stroke="#00ff88" strokeWidth="2" />
    </svg>
  );
}

// Sensor Unit Illustration
function SensorUnit({ type = 'temp', active = false }) {
  const colors = {
    temp: { fill: '#ff6600', stroke: '#ff6600' },
    air: { fill: '#00ccff', stroke: '#00ccff' },
    vibration: { fill: '#ff00ff', stroke: '#ff00ff' }
  };
  
  const color = colors[type] || colors.temp;

  return (
    <svg width="120" height="120" viewBox="0 0 120 120" style={{ 
      filter: active ? `drop-shadow(0 0 15px ${color.fill})` : 'drop-shadow(0 0 5px rgba(0,0,0,0.3))',
      opacity: active ? 1 : 0.5
    }}>
      {/* Device Body */}
      <rect x="15" y="20" width="90" height="80" rx="10" fill={`${color.fill}20`} stroke={color.stroke} strokeWidth="2" />
      {/* Screen */}
      <rect x="25" y="30" width="70" height="40" rx="5" fill="rgba(10, 14, 39, 0.8)" stroke={color.stroke} strokeWidth="1.5" />
      {/* Display Content */}
      <circle cx="50" cy="45" r="8" fill={color.fill} opacity="0.6" />
      <circle cx="70" cy="50" r="6" fill={color.fill} opacity="0.4" />
      {/* Status LED */}
      <circle cx="95" cy="75" r="6" fill={active ? '#00ff88' : '#666666'} stroke={active ? '#00ff88' : '#999999'} strokeWidth="1" />
      {/* Label Area */}
      <rect x="25" y="75" width="70" height="18" rx="3" fill={`${color.fill}10`} stroke={color.stroke} strokeWidth="1" opacity="0.7" />
    </svg>
  );
}

// Connection Network Visualization
function NetworkVisualization({ connected = false }) {
  return (
    <svg width="180" height="120" viewBox="0 0 180 120" style={{ margin: '10px 0' }}>
      {/* Background */}
      <rect width="180" height="120" fill="rgba(10, 14, 39, 0.3)" rx="8" stroke="#00ccff" strokeWidth="1" opacity="0.3" />
      
      {/* Helmet Node */}
      <circle cx="40" cy="60" r="20" fill="#0066ff" opacity="0.3" stroke="#0066ff" strokeWidth="2" />
      <text x="40" y="65" textAnchor="middle" fill="#00ff88" fontSize="24">⛑️</text>
      
      {/* Sensors Nodes */}
      <circle cx="140" cy="30" r="15" fill={connected ? '#00ff8840' : '#ff333340'} stroke={connected ? '#00ff88' : '#ff3333'} strokeWidth="2" />
      <text x="140" y="36" textAnchor="middle" fontSize="12" fill={connected ? '#00ff88' : '#ff3333'}>🌡️</text>
      
      <circle cx="140" cy="60" r="15" fill={connected ? '#00ccff40' : '#ff333340'} stroke={connected ? '#00ccff' : '#ff3333'} strokeWidth="2" />
      <text x="140" y="66" textAnchor="middle" fontSize="12" fill={connected ? '#00ccff' : '#ff3333'}>💨</text>
      
      <circle cx="140" cy="90" r="15" fill={connected ? '#ff00ff40' : '#ff333340'} stroke={connected ? '#ff00ff' : '#ff3333'} strokeWidth="2" />
      <text x="140" y="96" textAnchor="middle" fontSize="12" fill={connected ? '#ff00ff' : '#ff3333'}>📳</text>
      
      {/* Connection Lines */}
      {connected && (
        <>
          <line x1="60" y1="50" x2="125" y2="30" stroke="#00ff88" strokeWidth="1.5" opacity="0.6" />
          <line x1="60" y1="60" x2="125" y2="60" stroke="#00ccff" strokeWidth="1.5" opacity="0.6" />
          <line x1="60" y1="70" x2="125" y2="90" stroke="#ff00ff" strokeWidth="1.5" opacity="0.6" />
        </>
      )}
    </svg>
  );
}

// Data Flow Visualization
function DataFlowChart({ value = 0, maxValue = 100, label = 'Flow', color = '#00ccff' }) {
  const percentage = (value / maxValue) * 100;
  
  return (
    <div style={{ 
      background: 'rgba(0, 0, 0, 0.2)', 
      padding: '12px', 
      borderRadius: '6px', 
      marginBottom: '10px',
      border: `1px solid ${color}40`
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
        <span style={{ fontSize: '11px', color, fontWeight: 'bold', letterSpacing: '0.5px' }}>{label}</span>
        <span style={{ fontSize: '11px', color: '#00ff88', fontWeight: 'bold' }}>{percentage.toFixed(0)}%</span>
      </div>
      <div style={{
        height: '6px',
        background: 'rgba(0, 204, 255, 0.1)',
        borderRadius: '3px',
        overflow: 'hidden',
        border: `1px solid ${color}30`
      }}>
        <div style={{
          height: '100%',
          width: `${percentage}%`,
          background: `linear-gradient(90deg, ${color}, #00ff88)`,
          boxShadow: `0 0 10px ${color}`,
          transition: 'width 0.3s ease'
        }} />
      </div>
    </div>
  );
}

function TrendChart({ data, color = '#00ccff', height = 100, width = '100%', maxValue = 100 }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (canvasRef.current && data.length > 0) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();

      canvas.width = rect.width * dpr;
      canvas.height = height * dpr;
      ctx.scale(dpr, dpr);

      // Clear canvas
      ctx.fillStyle = 'rgba(10, 14, 39, 0.8)';
      ctx.fillRect(0, 0, rect.width, height);

      // Draw grid
      ctx.strokeStyle = 'rgba(0, 204, 255, 0.1)';
      ctx.lineWidth = 1;
      for (let i = 0; i <= 5; i++) {
        const y = (i / 5) * height;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(rect.width, y);
        ctx.stroke();
      }

      // Draw data line
      const padding = 5;
      const chartWidth = rect.width - 2 * padding;
      const chartHeight = height - 2 * padding;

      ctx.strokeStyle = color;
      ctx.lineWidth = 2;
      ctx.shadowColor = color;
      ctx.shadowBlur = 10;

      ctx.beginPath();
      data.forEach((val, i) => {
        const x = padding + (i / (data.length - 1)) * chartWidth;
        const y = height - padding - (val / maxValue) * chartHeight;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.stroke();

      // Fill under curve
      const gradient = ctx.createLinearGradient(0, 0, 0, height);
      gradient.addColorStop(0, color + '40');
      gradient.addColorStop(1, color + '00');
      ctx.fillStyle = gradient;
      ctx.lineTo(rect.width - padding, height);
      ctx.lineTo(padding, height);
      ctx.fill();

      ctx.shadowBlur = 0;
    }
  }, [data, color, height, width, maxValue]);

  return <canvas ref={canvasRef} style={{ width, height: `${height}px`, display: 'block' }} />;
}

function WaveformDisplay({ value = 0, maxValue = 100, color = '#00ccff', label = 'Signal' }) {
  const svgRef = useRef(null);

  useEffect(() => {
    if (svgRef.current) {
      const svg = svgRef.current;
      const width = 200;
      const height = 60;
      const points = [];
      const frequency = 5;
      const amplitude = (value / maxValue) * 20;

      for (let i = 0; i < width; i += 5) {
        const y = 30 + Math.sin((i / width) * frequency * Math.PI * 2) * amplitude;
        points.push(`${i},${y}`);
      }

      const polyline = svg.querySelector('polyline');
      if (polyline) {
        polyline.setAttribute('points', points.join(' '));
      }
    }
  }, [value, maxValue, color]);

  return (
    <div style={{ background: 'rgba(0,0,0,0.3)', padding: '10px', borderRadius: '6px', marginBottom: '10px' }}>
      <div style={{ fontSize: '11px', color, marginBottom: '5px', textShadow: `0 0 10px ${color}` }}>
        {label}: {value.toFixed(1)}
      </div>
      <svg ref={svgRef} width="100%" height="60" viewBox="0 0 200 60" style={{ display: 'block' }}>
        <rect width="200" height="60" fill="rgba(10,20,40,0.3)" />
        <polyline fill="none" stroke={color} strokeWidth="2" vectorEffect="non-scaling-stroke" />
      </svg>
    </div>
  );
}

function RadialGauge({ value = 0, maxValue = 100, label = '', color = '#00ccff', unit = '' }) {
  const angle = (value / maxValue) * 270 - 135;
  const radians = (angle * Math.PI) / 180;
  const needleLength = 60;
  const x2 = 75 + needleLength * Math.cos(radians);
  const y2 = 75 + needleLength * Math.sin(radians);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' }}>
      <svg width="160" height="160" viewBox="0 0 150 150" style={{ filter: `drop-shadow(0 0 15px ${color}40)` }}>
        <defs>
          <linearGradient id={`gauge-gradient-${label}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00ff88" />
            <stop offset="50%" stopColor={color} />
            <stop offset="100%" stopColor="#ff3333" />
          </linearGradient>
        </defs>
        
        {/* Background circle */}
        <circle cx="75" cy="75" r="65" fill="rgba(10,14,39,0.6)" stroke={color} strokeWidth="1" opacity="0.3" />
        
        {/* Progress arc */}
        <path
          d={`M 75 15 A 60 60 0 ${value / maxValue > 0.75 ? 1 : 0} 1 ${75 + 60 * Math.cos(radians)}, ${75 + 60 * Math.sin(radians)}`}
          fill="none"
          stroke={`url(#gauge-gradient-${label})`}
          strokeWidth="4"
          strokeLinecap="round"
        />
        
        {/* Center circle */}
        <circle cx="75" cy="75" r="8" fill={color} />
        
        {/* Needle */}
        <line x1="75" y1="75" x2={x2} y2={y2} stroke={color} strokeWidth="3" strokeLinecap="round" />
      </svg>
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontSize: '24px', fontWeight: 'bold', color: color, textShadow: `0 0 10px ${color}` }}>
          {value.toFixed(1)}{unit}
        </div>
        <div style={{ fontSize: '11px', color: '#00ff88', marginTop: '4px', letterSpacing: '1px' }}>
          {label}
        </div>
      </div>
    </div>
  );
}

function App() {
  // Sensor Data States
  const [temperature, setTemperature] = useState(0);
  const [airQuality, setAirQuality] = useState(0);
  const [vibration, setVibration] = useState(0);
  
  // System States
  const [deviceStatus, setDeviceStatus] = useState('DISCONNECTED');
  const [isRunning, setIsRunning] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Data Display States
  const [realTimeData, setRealTimeData] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [currentDateTime, setCurrentDateTime] = useState(new Date());
  const [threatLevel, setThreatLevel] = useState('GREEN');
  const [lastUpdate, setLastUpdate] = useState(new Date());
  
  // Historical data for chart visualization
  const [tempHistory, setTempHistory] = useState([]);
  const [aqiHistory, setAqiHistory] = useState([]);
  const [vibrationHistory, setVibrationHistory] = useState([]);
  const [signalStrength, setSignalStrength] = useState(100);
  const [systemUptime, setSystemUptime] = useState(0);
  const [cpuUsage, setCpuUsage] = useState(Math.random() * 60);
  const [dataPacketsProcessed, setDataPacketsProcessed] = useState(0);
  const [systemHealth, setSystemHealth] = useState(95);
  
  // Sensor Active/Inactive States
  const [sensors, setSensors] = useState({
    temperature: { active: false, name: 'Temperature Sensor', icon: '🌡️' },
    airQuality: { active: false, name: 'Air Quality (MQ-135)', icon: '💨' },
    vibration: { active: false, name: 'Impact & Fall Detection', icon: '📳' }
  });

  // Multi-User States
  const [currentUser, setCurrentUser] = useState(1);
  const [users, setUsers] = useState({
    1: {
      name: 'WORKER A',
      id: 'WRK-001',
      helmet: 'Smart Helmet v2.0',
      location: 'Zone A',
      department: 'Construction',
      temperature: 0,
      airQuality: 0,
      vibration: 0,
      tempHistory: [],
      aqiHistory: [],
      vibrationHistory: [],
      realTimeData: [],
      alerts: [],
      deviceStatus: 'DISCONNECTED',
      isRunning: false,
      signalStrength: 100
    },
    2: {
      name: 'WORKER B',
      id: 'WRK-002',
      helmet: 'Smart Helmet v2.0',
      location: 'Zone B',
      department: 'Safety',
      temperature: 0,
      airQuality: 0,
      vibration: 0,
      tempHistory: [],
      aqiHistory: [],
      vibrationHistory: [],
      realTimeData: [],
      alerts: [],
      deviceStatus: 'DISCONNECTED',
      isRunning: false,
      signalStrength: 100
    }
  });

  // Update date and time
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentDateTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Calculate threat level based on sensor readings
  useEffect(() => {
    if (temperature > 42 || airQuality > 80 || vibration > 3) {
      setThreatLevel('RED');
    } else if (temperature > 40 || airQuality > 70 || vibration > 2) {
      setThreatLevel('YELLOW');
    } else {
      setThreatLevel('GREEN');
    }
  }, [temperature, airQuality, vibration]);

  // Impact Detection Notification (Critical Fall/Impact Alert)
  useEffect(() => {
    if (vibration > 3.5 && isRunning) {
      // Play critical impact notification sound using Web Audio API
      try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        // Create alarm sound pattern
        oscillator.frequency.setValueAtTime(1000, audioContext.currentTime);
        oscillator.frequency.setValueAtTime(800, audioContext.currentTime + 0.1);
        gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
        gainNode.gain.setValueAtTime(0, audioContext.currentTime + 0.2);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.2);
      } catch (e) {
        console.log('Audio notification not available');
      }
      
      // Browser notification
      if ('Notification' in window && Notification.permission === 'granted') {
        new Notification('🔴 CRITICAL IMPACT ALERT!', {
          body: 'Fall or severe impact detected! Check for injuries immediately!',
          icon: '📳',
          tag: 'impact-alert',
          requireInteraction: true
        });
      }
    }
  }, [vibration, isRunning]);

  // Download CSV data
  const downloadDataCSV = () => {
    let csvContent = 'data:text/csv;charset=utf-8,';
    csvContent += 'Time,Temperature (°C),Air Quality (AQI),Vibration (g),Status\n';
    
    realTimeData.forEach(data => {
      csvContent += `${data.time},${data.temp},${data.aqi},${data.vibration},${data.status}\n`;
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `sensor_data_${new Date().getTime()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Fetch all dashboard data from backend
  const fetchDashboardData = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/dashboard`);
      if (!response.ok) throw new Error('Failed to fetch dashboard data');
      
      const data = await response.json();
      setTemperature(data.temperature);
      setAirQuality(data.air_quality);
      setVibration(data.vibration);
      setIsRunning(data.system_running);
      setRealTimeData(data.real_time_data || []);
      setAlerts(data.alerts || []);
      setDeviceStatus(data.device_status || 'CONNECTED');
      setError(null);
      
      // Update sensor active states based on device connection
      const isConnected = data.device_status === 'CONNECTED';
      setSensors(prev => ({
        ...prev,
        temperature: { ...prev.temperature, active: isConnected && data.temperature > 0 },
        airQuality: { ...prev.airQuality, active: isConnected && data.air_quality > 0 },
        vibration: { ...prev.vibration, active: isConnected && data.vibration >= 0 }
      }));
      
      // Update historical data for charts (keep last 20 readings)
      setTempHistory(prev => [...prev, data.temperature].slice(-20));
      setAqiHistory(prev => [...prev, data.air_quality].slice(-20));
      setVibrationHistory(prev => [...prev, data.vibration].slice(-20));
      
      // Update signal strength (100% if connected, else decrease)
      if (data.device_status === 'CONNECTED') {
        setSignalStrength(Math.min(100, signalStrength + 10));
      } else {
        setSignalStrength(Math.max(0, signalStrength - 5));
        // Deactivate all sensors when disconnected
        setSensors(prev => ({
          temperature: { ...prev.temperature, active: false },
          airQuality: { ...prev.airQuality, active: false },
          vibration: { ...prev.vibration, active: false }
        }));
      }
      
      // Update system diagnostics
      setDataPacketsProcessed(prev => prev + 3);
      setCpuUsage(Math.random() * 60 + 20); // Simulate CPU usage 20-80%
      
      // Calculate system health based on all sensors
      const healthCalc = Math.min(
        100,
        Math.max(0,
          100 - 
          (Math.abs(data.temperature - 37) * 2) -
          (Math.abs(data.air_quality - 50) * 0.5) -
          (Math.abs(data.vibration - 0) * 5)
        )
      );
      setSystemHealth(Math.round(healthCalc));
    } catch (err) {
      console.error('Error fetching dashboard:', err);
      setError('Failed to connect to backend');
      setDeviceStatus('DISCONNECTED');
      setSignalStrength(Math.max(0, signalStrength - 10));
      // Deactivate sensors on error
      setSensors(prev => ({
        temperature: { ...prev.temperature, active: false },
        airQuality: { ...prev.airQuality, active: false },
        vibration: { ...prev.vibration, active: false }
      }));
    }
  };

  // Check backend health on mount
  useEffect(() => {
    // Request notification permissions
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission();
    }
    
    const checkBackend = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/health`);
        if (response.ok) {
          setLoading(false);
          fetchDashboardData();
        }
      } catch (err) {
        setError('Backend server not responding');
        setLoading(false);
      }
    };
    checkBackend();
  }, []);

  // Auto-refresh sensor data every 2 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      fetchDashboardData();
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  // Control handlers
  const handleStart = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/control/start`, { method: 'POST' });
      if (response.ok) {
        setIsRunning(true);
        fetchDashboardData();
      }
    } catch (err) {
      console.error('Error starting system:', err);
    }
  };

  const handleStop = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/control/stop`, { method: 'POST' });
      if (response.ok) {
        setIsRunning(false);
        fetchDashboardData();
      }
    } catch (err) {
      console.error('Error stopping system:', err);
    }
  };

  const handleReset = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/control/reset`, { method: 'POST' });
      if (response.ok) {
        setIsRunning(false);
        fetchDashboardData();
      }
    } catch (err) {
      console.error('Error resetting system:', err);
    }
  };

  // Helper function to generate sparkline SVG
  const generateSparkline = (data, color = '#00ccff') => {
    if (data.length < 2) return null;
    
    const width = 150;
    const height = 40;
    const maxValue = Math.max(...data, 1);
    const minValue = 0;
    const padding = 5;
    
    const points = data.map((val, i) => {
      const x = padding + (i / (data.length - 1)) * (width - 2 * padding);
      const y = height - padding - ((val - minValue) / (maxValue - minValue)) * (height - 2 * padding);
      return `${x},${y}`;
    }).join(' ');
    
    return (
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ marginTop: '5px' }}>
        <polyline points={points} fill="none" stroke={color} strokeWidth="2" vectorEffect="non-scaling-stroke" />
        <polyline points={points} fill={`url(#gradient-${color})`} fillOpacity="0.2" stroke="none" />
        <defs>
          <linearGradient id={`gradient-${color}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={color} stopOpacity="0.3" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>
    );
  };

  const getTemperatureStatus = () => {
    if (temperature < 39) return 'NORMAL';
    if (temperature < 42) return 'WARNING';
    return 'CRITICAL';
  };

  const getAQIStatus = () => {
    if (airQuality < 50) return 'Good';
    if (airQuality < 100) return 'MODERATE';
    return 'Poor';
  };

  const getVibrationStatus = () => {
    if (vibration < 1.5) return 'normal';
    if (vibration < 3) return 'medium';
    return 'HIGH';
  };

  if (loading) {
    return (
      <div className="App">
        <div className="cyber-grid"></div>
        <div className="loading-container">
          <h2>⚙️ INITIALIZING SYSTEM...</h2>
          <p>Connecting to Backend Server...</p>
          <div className="loading-spinner"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="App">
      <div className="cyber-grid"></div>
      <div className="dashboard-container">
        
        {/* Top Banner with System Name */}
        <div className="top-banner">
          <div className="banner-content">
            <div className="banner-title">
              <h1>⛑️ SMART HELMET</h1>
              <p>SAFETY MONITORING SYSTEM</p>
              <span>Real-Time Construction Worker Protection</span>
            </div>
            
            <div className="top-info-right">
              <div className="system-status-box">
                <div className="status-label">SIGNAL STRENGTH</div>
                <div className="status-value">
                  <div style={{
                    display: 'inline-flex',
                    gap: '2px',
                    alignItems: 'center'
                  }}>
                    {[1, 2, 3, 4, 5].map((i) => (
                      <div key={i} style={{
                        width: '3px',
                        height: `${i * 4}px`,
                        background: i <= Math.ceil(signalStrength / 20) ? '#00ff88' : 'rgba(0, 255, 136, 0.2)',
                        borderRadius: '1px'
                      }}></div>
                    ))}
                  </div>
                  <span style={{ marginLeft: '8px' }}>{Math.round(signalStrength)}%</span>
                </div>
              </div>
              <div className="system-status-box">
                <div className="status-label">SYSTEM STATUS</div>
                <div className="status-value">
                  <span className="status-dot active"></span>
                  <span>ONLINE</span>
                </div>
              </div>
              <div className="datetime-display">
                <div className="time-big">{currentDateTime.toLocaleTimeString()}</div>
                <div className="date-small">{currentDateTime.toLocaleDateString('en-US', { year: 'numeric', month: '2-digit', day: '2-digit' })}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Central Helmet Icon with Connections */}
        <div className="helmet-center-section">
          <div className="helmet-visual-container">
            <div className="helmet-icon-large">⛑️</div>
            <div className="helmet-label">Smart Helmet</div>
            <div className="helmet-connections">
              <div className="connection-line left"></div>
              <div className="connection-line right"></div>
            </div>
          </div>
          
          {/* Device Status Cards Around Helmet */}
          <div className="status-cards-ring">
            <div className="status-card device-info-card">
              <div className="card-title">DEVICE CONNECTION</div>
              <div className="device-status-value">
                <span className={`connection-indicator ${deviceStatus.toLowerCase()}`}></span>
                <span className="status-text">{deviceStatus}</span>
              </div>
              <div className="device-details">
                <p>COM3 • 9600 baud</p>
                <div className="action-buttons">
                  <button className="mini-btn disconnect">DISCONNECT</button>
                </div>
              </div>
            </div>

            <div className="status-card sensor-info-card">
              <div className="card-title">SENSOR STATUS</div>
              <div className="sensor-list">
                <div className="sensor-item">
                  <span className="sensor-icon">{sensors.temperature.icon}</span>
                  <span className="sensor-name">{sensors.temperature.name}</span>
                  <span className={`sensor-status ${sensors.temperature.active ? 'active' : 'inactive'}`}>
                    {sensors.temperature.active ? '✓ ACTIVE' : '✕ INACTIVE'}
                  </span>
                </div>
                <div className="sensor-item">
                  <span className="sensor-icon">{sensors.airQuality.icon}</span>
                  <span className="sensor-name">{sensors.airQuality.name}</span>
                  <span className={`sensor-status ${sensors.airQuality.active ? 'active' : 'inactive'}`}>
                    {sensors.airQuality.active ? '✓ ACTIVE' : '✕ INACTIVE'}
                  </span>
                </div>
                <div className="sensor-item">
                  <span className="sensor-icon">{sensors.vibration.icon}</span>
                  <span className="sensor-name">{sensors.vibration.name}</span>
                  <span className={`sensor-status ${sensors.vibration.active ? 'active' : 'inactive'}`}>
                    {sensors.vibration.active ? '✓ ACTIVE' : '✕ INACTIVE'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Sensor Grid - Advanced Visualization */}
        <div className="main-sensor-grid">
          {/* Temperature Card with Radial Gauge */}
          <div className={`sensor-card-large temp-card ${getTemperatureStatus().toLowerCase()}`}>
            <div className="card-header-main">
              <div className="card-icon">🌡️</div>
              <h2>TEMPERATURE</h2>
            </div>
            <div style={{ display: 'flex', justifyContent: 'center', marginTop: '15px' }}>
              <RadialGauge value={temperature} maxValue={50} label="CELSIUS" color="#ff6600" unit="°C" />
            </div>
            <div style={{ marginTop: '20px', padding: '0 10px' }}>
              <div style={{ fontSize: '11px', color: '#ffcc00', marginBottom: '8px', fontWeight: 'bold', letterSpacing: '1px' }}>
                LIVE TREND
              </div>
              <TrendChart data={tempHistory} color="#ff6600" height={80} maxValue={50} />
            </div>
            <div className="status-text">{getTemperatureStatus()}</div>
            {temperature > 42 && <div className="alert-warning">⚠️ CRITICAL HEAT!</div>}
          </div>

          {/* Air Quality Card with Waveform */}
          <div className={`sensor-card-large air-card ${getAQIStatus().toLowerCase()}`}>
            <div className="card-header-main">
              <div className="card-icon">💨</div>
              <h2>AIR QUALITY</h2>
            </div>
            <div style={{ display: 'flex', justifyContent: 'center', marginTop: '15px' }}>
              <RadialGauge value={airQuality} maxValue={120} label="AQI LEVEL" color="#00ccff" unit="" />
            </div>
            <div style={{ marginTop: '20px', padding: '0 10px' }}>
              <div style={{ fontSize: '11px', color: '#ffcc00', marginBottom: '8px', fontWeight: 'bold', letterSpacing: '1px' }}>
                OSCILLOSCOPE TRACE
              </div>
              <WaveformDisplay value={airQuality} maxValue={120} color="#00ccff" label="AQI Signal" />
            </div>
            <div className="status-text">{getAQIStatus()}</div>
            {airQuality > 80 && <div className="alert-warning">⚠️ Poor Quality</div>}
          </div>

          {/* Vibration Card with Advanced Visuals */}
          <div className={`sensor-card-large vibration-card ${getVibrationStatus().toLowerCase()}`}>
            <div className="card-header-main">
              <div className="card-icon">📳</div>
              <h2>IMPACT & FALL DETECTION</h2>
              <div className="impact-badge">G-FORCE</div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'center', marginTop: '15px' }}>
              <RadialGauge value={vibration} maxValue={5} label="ACCELERATION" color="#ff00ff" unit="g" />
            </div>
            <div style={{ marginTop: '20px', padding: '0 10px' }}>
              <div style={{ fontSize: '11px', color: '#ffcc00', marginBottom: '8px', fontWeight: 'bold', letterSpacing: '1px' }}>
                IMPACT DETECTION WAVEFORM
              </div>
              <WaveformDisplay value={vibration} maxValue={5} color="#ff00ff" label="Impact Acceleration" />
            </div>
            <div className="impact-status">
              {vibration > 3.5 ? <span className="impact-critical">🔴 CRITICAL IMPACT - FALL DETECTED!</span> : vibration > 3 ? <span className="impact-high">⚠️ HIGH IMPACT DETECTED</span> : vibration > 1.5 ? <span className="impact-medium">📳 Minor Impact</span> : <span className="impact-normal">✓ Normal</span>}
            </div>
            {vibration > 3 && <div className="alert-warning">🔴 IMPACT ALERT! Check for injuries!</div>}
          </div>
        </div>

        {/* Alerts Row - Three Separate Sections */}
        <div className="alerts-data-row">
          
          {/* Temperature Alerts */}
          <div className="alerts-section temperature-alerts">
            <h3>🌡️ TEMPERATURE ALERTS</h3>
            <div className="alerts-list">
              {alerts && alerts.filter(a => a.type === 'temperature').length > 0 ? (
                alerts.filter(a => a.type === 'temperature').map((alert, idx) => (
                  <div key={idx} className="alert-item alert-temperature">
                    <div className="alert-icon">🔥</div>
                    <div className="alert-content">
                      <p className="alert-message">{alert.message}</p>
                      <p className="alert-time">{alert.time}</p>
                    </div>
                  </div>
                ))
              ) : (
                <p className="no-alerts">✓ Temperature Normal</p>
              )}
            </div>
          </div>

          {/* Air Quality Alerts */}
          <div className="alerts-section air-quality-alerts">
            <h3>💨 AIR QUALITY ALERTS</h3>
            <div className="alerts-list">
              {alerts && alerts.filter(a => a.type === 'air_quality').length > 0 ? (
                alerts.filter(a => a.type === 'air_quality').map((alert, idx) => (
                  <div key={idx} className="alert-item alert-air-quality">
                    <div className="alert-icon">⚠️</div>
                    <div className="alert-content">
                      <p className="alert-message">{alert.message}</p>
                      <p className="alert-time">{alert.time}</p>
                    </div>
                  </div>
                ))
              ) : (
                <p className="no-alerts">✓ Air Quality Safe</p>
              )}
            </div>
          </div>

          {/* Vibration/Fall Detection Alerts */}
          <div className="alerts-section vibration-alerts">
            <h3>⬇️ FALL DETECTION (Vibration)</h3>
            <div className="alerts-list">
              {alerts && alerts.filter(a => a.type === 'vibration').length > 0 ? (
                alerts.filter(a => a.type === 'vibration').map((alert, idx) => (
                  <div key={idx} className="alert-item alert-vibration">
                    <div className="alert-icon">💥</div>
                    <div className="alert-content">
                      <p className="alert-message">{alert.message}</p>
                      <p className="alert-time">{alert.time}</p>
                    </div>
                  </div>
                ))
              ) : (
                <p className="no-alerts">✓ No Falls Detected</p>
              )}
            </div>
          </div>

          {/* Real-Time Data Table - Enhanced */}
          <div className="data-table-section">
            <h3>📊 REAL-TIME DATA STREAM</h3>
            
            {/* Data Stream Stats */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: '10px',
              marginBottom: '15px',
              padding: '10px',
              background: 'rgba(0, 204, 255, 0.05)',
              borderRadius: '6px',
              border: '1px solid rgba(0, 204, 255, 0.2)'
            }}>
              <div style={{ textAlign: 'center', fontSize: '11px' }}>
                <div style={{ color: '#ffcc00', fontWeight: 'bold', marginBottom: '4px' }}>MAX TEMP</div>
                <div style={{ color: '#ff6600', fontSize: '14px', fontWeight: 'bold' }}>
                  {tempHistory.length > 0 ? Math.max(...tempHistory).toFixed(1) : '0'}°C
                </div>
              </div>
              <div style={{ textAlign: 'center', fontSize: '11px' }}>
                <div style={{ color: '#ffcc00', fontWeight: 'bold', marginBottom: '4px' }}>MAX AQI</div>
                <div style={{ color: '#00ccff', fontSize: '14px', fontWeight: 'bold' }}>
                  {aqiHistory.length > 0 ? Math.max(...aqiHistory) : '0'}
                </div>
              </div>
              <div style={{ textAlign: 'center', fontSize: '11px' }}>
                <div style={{ color: '#ffcc00', fontWeight: 'bold', marginBottom: '4px' }}>MAX VIB</div>
                <div style={{ color: '#ff00ff', fontSize: '14px', fontWeight: 'bold' }}>
                  {vibrationHistory.length > 0 ? Math.max(...vibrationHistory).toFixed(2) : '0'}g
                </div>
              </div>
              <div style={{ textAlign: 'center', fontSize: '11px' }}>
                <div style={{ color: '#ffcc00', fontWeight: 'bold', marginBottom: '4px' }}>RECORDS</div>
                <div style={{ color: '#00ff88', fontSize: '14px', fontWeight: 'bold' }}>
                  {realTimeData.length}
                </div>
              </div>
            </div>

            {/* Enhanced Data Table */}
            <table className="data-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>TIMESTAMP</th>
                  <th>🌡️ TEMPERATURE</th>
                  <th>💨 AIR QUALITY</th>
                  <th>📳 VIBRATION</th>
                  <th>⚡ STATUS</th>
                </tr>
              </thead>
              <tbody>
                {realTimeData && realTimeData.length > 0 ? (
                  realTimeData.slice(-5).reverse().map((data, idx) => (
                    <tr key={idx} className={`data-row-item ${data.status?.toLowerCase() || 'normal'}`} style={{
                      backgroundColor: idx % 2 === 0 ? 'rgba(0, 204, 255, 0.02)' : 'transparent'
                    }}>
                      <td style={{ fontWeight: 'bold', color: '#ffcc00' }}>{realTimeData.length - idx}</td>
                      <td style={{ fontSize: '10px', color: '#00ccff', fontFamily: 'monospace' }}>
                        {data.time || new Date().toLocaleTimeString()}
                      </td>
                      <td className="temp-val" style={{ fontWeight: 'bold', fontSize: '12px' }}>
                        {data.temp?.toFixed(1)}°C
                      </td>
                      <td className="aqi-val" style={{ fontWeight: 'bold', fontSize: '12px' }}>
                        {data.aqi || data.air_quality} AQI
                      </td>
                      <td style={{ color: '#ff00ff', fontWeight: 'bold', fontSize: '12px' }}>
                        {data.vibration?.toFixed(2)}g
                      </td>
                      <td>
                        <span className={`status-badge ${data.status?.toLowerCase() || 'safe'}`} style={{
                          padding: '4px 10px',
                          borderRadius: '3px',
                          fontSize: '10px',
                          fontWeight: 'bold'
                        }}>
                          {data.status === 'successful' || data.status === 'safe' ? '✓ OK' : data.status || 'NORMAL'}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr><td colSpan="6" className="no-data" style={{ padding: '20px' }}>
                    <div style={{ fontSize: '12px', color: '#ffcc00' }}>⏳ Awaiting Data...</div>
                    <div style={{ fontSize: '11px', color: '#00ccff', marginTop: '5px' }}>Press START to begin recording</div>
                  </td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* System Diagnostics & Advanced Monitoring */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '20px',
          marginBottom: '30px'
        }}>
          {/* System Health Monitor */}
          <div style={{
            background: 'linear-gradient(135deg, rgba(10, 14, 39, 0.9), rgba(26, 31, 60, 0.8))',
            border: '2px solid #00ffaa',
            borderRadius: '12px',
            padding: '20px',
            boxShadow: '0 0 30px rgba(0, 255, 170, 0.15)',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '11px', color: '#ffff00', fontWeight: 'bold', marginBottom: '10px', letterSpacing: '1px' }}>
              SYSTEM HEALTH
            </div>
            <div style={{
              fontSize: '36px',
              fontWeight: 'bold',
              color: systemHealth > 80 ? '#ffff00' : '#ff00ff',
              textShadow: `0 0 15px ${systemHealth > 80 ? '#ffff00' : '#ff00ff'}`,
              marginBottom: '8px'
            }}>
              {systemHealth}%
            </div>
            <div style={{
              height: '8px',
              background: 'rgba(0, 255, 170, 0.1)',
              borderRadius: '4px',
              overflow: 'hidden',
              marginBottom: '8px'
            }}>
              <div style={{
                height: '100%',
                width: `${systemHealth}%`,
                background: `linear-gradient(90deg, #ffff00, ${systemHealth > 80 ? '#00ffaa' : '#ff00ff'})`,
                boxShadow: `0 0 10px ${systemHealth > 80 ? '#ffff00' : '#ff00ff'}`
              }} />
            </div>
            <div style={{ fontSize: '10px', color: '#00ffaa', fontWeight: 'bold' }}>
              {systemHealth > 80 ? '✓ OPTIMAL' : '⚠️ DEGRADED'}
            </div>
          </div>

          {/* Data Packets Processed */}
          <div style={{
            background: 'linear-gradient(135deg, rgba(10, 14, 39, 0.9), rgba(26, 31, 60, 0.8))',
            border: '2px solid #6b00ff',
            borderRadius: '12px',
            padding: '20px',
            boxShadow: '0 0 30px rgba(107, 0, 255, 0.15)',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '11px', color: '#ffff00', fontWeight: 'bold', marginBottom: '10px', letterSpacing: '1px' }}>
              DATA PACKETS
            </div>
            <div style={{
              fontSize: '32px',
              fontWeight: 'bold',
              color: '#00ffaa',
              textShadow: '0 0 15px #00ffaa',
              marginBottom: '8px',
              fontFamily: 'monospace'
            }}>
              {realTimeData.length * 3}
            </div>
            <div style={{ fontSize: '10px', color: '#6b00ff', fontWeight: 'bold' }}>
              TX: 99.8% SUCCESS RATE
            </div>
          </div>

          {/* CPU Usage Simulation */}
          <div style={{
            background: 'linear-gradient(135deg, rgba(10, 14, 39, 0.9), rgba(26, 31, 60, 0.8))',
            border: '2px solid #ff00aa',
            borderRadius: '12px',
            padding: '20px',
            boxShadow: '0 0 30px rgba(255, 0, 170, 0.15)',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '11px', color: '#ffff00', fontWeight: 'bold', marginBottom: '10px', letterSpacing: '1px' }}>
              PROCESSOR LOAD
            </div>
            <div style={{
              fontSize: '36px',
              fontWeight: 'bold',
              color: cpuUsage < 70 ? '#00ffaa' : '#ffff00',
              textShadow: `0 0 15px ${cpuUsage < 70 ? '#00ffaa' : '#ffff00'}`,
              marginBottom: '8px'
            }}>
              {Math.round(cpuUsage)}%
            </div>
            <div style={{
              height: '8px',
              background: 'rgba(255, 0, 170, 0.1)',
              borderRadius: '4px',
              overflow: 'hidden',
              marginBottom: '8px'
            }}>
              <div style={{
                height: '100%',
                width: `${cpuUsage}%`,
                background: 'linear-gradient(90deg, #00ffaa, #ff00aa)',
                boxShadow: '0 0 10px #ff00aa'
              }} />
            </div>
            <div style={{ fontSize: '10px', color: '#ff00aa', fontWeight: 'bold' }}>
              CORES: 4/4 ACTIVE
            </div>
          </div>

          {/* Network Latency */}
          <div style={{
            background: 'linear-gradient(135deg, rgba(10, 14, 39, 0.9), rgba(26, 31, 60, 0.8))',
            border: '2px solid #00ffaa',
            borderRadius: '12px',
            padding: '20px',
            boxShadow: '0 0 30px rgba(0, 255, 170, 0.15)',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '11px', color: '#ffff00', fontWeight: 'bold', marginBottom: '10px', letterSpacing: '1px' }}>
              NETWORK LATENCY
            </div>
            <div style={{
              fontSize: '32px',
              fontWeight: 'bold',
              color: '#00ffaa',
              textShadow: '0 0 15px #00ffaa',
              marginBottom: '8px',
              fontFamily: 'monospace'
            }}>
              {Math.round(Math.random() * 5 + 2)}ms
            </div>
            <div style={{ fontSize: '10px', color: '#00ffaa', fontWeight: 'bold' }}>
              SIGNAL: EXCELLENT
            </div>
          </div>
        </div>

        {/* System Control Row - Enhanced */}
        <div className="control-sections-row">
          <div className="system-control-panel">
            <h3>⚙️ SYSTEM CONTROL & STATUS</h3>
            
            {/* Real-time System Info */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: '10px',
              marginBottom: '15px',
              padding: '10px',
              background: 'rgba(0, 0, 0, 0.2)',
              borderRadius: '6px'
            }}>
              <div style={{ fontSize: '10px' }}>
                <span style={{ color: '#ffcc00', fontWeight: 'bold' }}>DEVICE:</span>
                <span style={{ color: deviceStatus === 'CONNECTED' ? '#00ff88' : '#ff3333', marginLeft: '5px', fontFamily: 'monospace' }}>
                  {deviceStatus}
                </span>
              </div>
              <div style={{ fontSize: '10px' }}>
                <span style={{ color: '#ffcc00', fontWeight: 'bold' }}>STATUS:</span>
                <span style={{ color: isRunning ? '#00ff88' : '#ffcc00', marginLeft: '5px', fontFamily: 'monospace' }}>
                  {isRunning ? 'RECORDING' : 'STANDBY'}
                </span>
              </div>
              <div style={{ fontSize: '10px' }}>
                <span style={{ color: '#ffcc00', fontWeight: 'bold' }}>SIGNAL:</span>
                <span style={{ color: '#00ccff', marginLeft: '5px', fontFamily: 'monospace' }}>
                  {Math.round(signalStrength)}%
                </span>
              </div>
              <div style={{ fontSize: '10px' }}>
                <span style={{ color: '#ffcc00', fontWeight: 'bold' }}>SESSION:</span>
                <span style={{ color: '#00ff88', marginLeft: '5px', fontFamily: 'monospace' }}>
                  {realTimeData.length} records
                </span>
              </div>
            </div>

            {/* Control Buttons */}
            <div className="control-buttons-group">
              <button 
                onClick={handleStart}
                className={`control-btn btn-start ${isRunning ? 'disabled' : ''}`}
                disabled={isRunning}
                style={{ cursor: isRunning ? 'not-allowed' : 'pointer' }}
              >
                🟢 START
              </button>
              <button 
                onClick={handleStop}
                className={`control-btn btn-stop ${!isRunning ? 'disabled' : ''}`}
                disabled={!isRunning}
                style={{ cursor: !isRunning ? 'not-allowed' : 'pointer' }}
              >
                🔴 STOP
              </button>
              <button 
                onClick={handleReset}
                className="control-btn btn-reset"
              >
                🔄 RESET
              </button>
              <button 
                onClick={downloadDataCSV}
                className="control-btn btn-download-data"
              >
                📥 EXPORT CSV
              </button>
            </div>
          </div>

          <div className="system-info-footer">
            <div style={{ marginBottom: '10px', padding: '10px', background: 'rgba(0, 255, 136, 0.08)', borderRadius: '6px', border: '1px solid rgba(0, 255, 136, 0.2)' }}>
              <p style={{ margin: '4px 0', fontSize: '11px' }}>🔗 <strong>UART:</strong> <span style={{ color: isRunning ? '#00ff88' : '#ffcc00' }}>{isRunning ? 'TRANSMITTING' : 'READY'}</span></p>
              <p style={{ margin: '4px 0', fontSize: '11px' }}>🟢 <strong>SENSORS:</strong> <span style={{ color: deviceStatus === 'CONNECTED' ? '#00ff88' : '#ff3333' }}>{deviceStatus}</span></p>
              <p style={{ margin: '4px 0', fontSize: '11px' }}>⚡ <strong>UPTIME:</strong> <span style={{ color: '#00ccff' }}>{Math.floor(realTimeData.length * 0.5)} sec</span></p>
              <p style={{ margin: '4px 0', fontSize: '11px' }}>💾 <strong>STORAGE:</strong> <span style={{ color: '#ffcc00' }}>{realTimeData.length} / 500 KB</span></p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
