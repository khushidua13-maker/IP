import { useEffect, useState } from "react";
import "./App.css";

const API = "http://localhost:3000/data";

// Helper component for Circular Progress
const CircularProgress = ({ value, max, size = 160, strokeWidth = 14, colorClass, icon }) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const safeMax = max > 0 ? max : 1;
  const percent = Math.min(value / safeMax, 1);
  const offset = circumference - percent * circumference;

  return (
    <div className="circular-progress" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <circle
          className="circle-bg"
          cx={size / 2}
          cy={size / 2}
          r={radius}
          strokeWidth={strokeWidth}
        />
        <circle
          className={`circle-progress ${colorClass}`}
          cx={size / 2}
          cy={size / 2}
          r={radius}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
      </svg>
      <div className="circle-content">
        <span className="circle-icon">{icon}</span>
        <div className="circle-value">
          <span className="current">{value}</span>
          {max > 0 && <span className="max">/{max}</span>}
        </div>
      </div>
    </div>
  );
};

function App() {
  const [data, setData] = useState({
    mode: "--",
    reps: 0,
    angle: 0,
    temp: 0,
    humidity: 0,
    risk: "--",
    status: "--",
    advice: "--",
    recommendedReps: 0,
    recommendedSets: 0,
    completedSets: 0,
    hydration: "Hydrated",
    repWarning: "Normal"
  });

  const [isConnected, setIsConnected] = useState(false);
  const [angleHistory, setAngleHistory] = useState(Array(30).fill(0));
  const [startTime, setStartTime] = useState(null);
  const [elapsedTime, setElapsedTime] = useState("00:00");
  const [repBump, setRepBump] = useState(false);

  // 🔄 Fetch data every 1 sec
  useEffect(() => {
    const interval = setInterval(() => {
      fetch(API)
        .then(res => res.json())
        .then(res => {
          setData(prevData => {
            if (res.reps > prevData.reps) {
              setRepBump(true);
              setTimeout(() => setRepBump(false), 500);
            }
            return { ...prevData, ...res };
          });
          
          setIsConnected(true);
          setStartTime(prev => prev || Date.now());

          setAngleHistory(prev => {
            const newHistory = [...prev, res.angle || 0];
            if (newHistory.length > 30) newHistory.shift();
            return newHistory;
          });
        })
        .catch(() => setIsConnected(false));
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // Timer logic
  useEffect(() => {
    let timer;
    if (isConnected && startTime) {
      timer = setInterval(() => {
        const diff = Math.floor((Date.now() - startTime) / 1000);
        const mins = String(Math.floor(diff / 60)).padStart(2, '0');
        const secs = String(diff % 60).padStart(2, '0');
        setElapsedTime(`${mins}:${secs}`);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isConnected, startTime]);

  const getRiskClass = () => {
    if (data.risk === "LOW") return "risk-low";
    if (data.risk === "MODERATE") return "risk-moderate";
    if (data.risk === "HIGH") return "risk-high";
    return "";
  };

  const generatePath = () => {
    const maxVal = 180;
    const width = 300;
    const height = 60;
    const points = angleHistory.map((val, index) => {
      const x = (index / (angleHistory.length - 1)) * width;
      const y = height - (Math.min(val, maxVal) / maxVal) * height;
      return `${x},${y}`;
    }).join(" L ");
    return `M ${points}`;
  };

  const getProgressWidth = (val, max) => `${Math.min((val / max) * 100, 100)}%`;

  return (
    <div className={`dashboard-wrapper ${(data.risk === 'HIGH' || data.repWarning !== 'Normal') ? 'danger-state' : ''}`}>
      
      <header className="top-nav">
        <div className="brand">
          <div className="logo-glow">⚡</div>
          <div>
            <h1>SmartKnee AI</h1>
            <p>Advanced Biomechanical Tracker</p>
          </div>
        </div>
        
        <div className="nav-controls">
          <div className="time-badge">
            <span className="time-icon">⏱️</span> {elapsedTime}
          </div>
          <div className={`connection-badge ${isConnected ? 'live' : 'offline'}`}>
            <div className="dot"></div>
            {isConnected ? "SYSTEM LIVE" : "OFFLINE"}
          </div>
        </div>
      </header>

      {/* Warnings Bar */}
      {(data.hydration !== 'Hydrated' || data.repWarning !== 'Normal') && (
        <div className="warnings-container">
          {data.hydration !== 'Hydrated' && (
            <div className="warning-toast hydrate-warning">
              <span className="warning-icon">💧</span>
              <div>
                <strong>Hydration Alert</strong>
                <span>{data.hydration}</span>
              </div>
            </div>
          )}
          {data.repWarning !== 'Normal' && (
            <div className="warning-toast overload-warning">
              <span className="warning-icon">⚠️</span>
              <div>
                <strong>Overload Warning</strong>
                <span>{data.repWarning}</span>
              </div>
            </div>
          )}
        </div>
      )}

      <main className="dashboard-grid">
        
        {/* Core Metrics: Mode, Reps, Sets */}
        <section className="core-panel">
          
          <div className="premium-card mode-card">
            <div className="card-header">
              <span className="header-icon">🎯</span>
              <h2>Active Mode</h2>
            </div>
            <div className="mode-display">
              <div className="mode-text">{data.mode}</div>
              <div className="mode-subtitle">Hardware synced</div>
            </div>
          </div>

          <div className={`premium-card progress-card ${repBump ? 'pulse-active' : ''}`}>
            <div className="card-header">
              <span className="header-icon">🔄</span>
              <h2>Repetitions</h2>
            </div>
            <div className="chart-center">
               <CircularProgress 
                 value={data.reps} 
                 max={data.recommendedReps} 
                 colorClass="reps-color"
                 icon="🏋️"
               />
            </div>
          </div>

          <div className="premium-card progress-card">
            <div className="card-header">
              <span className="header-icon">📈</span>
              <h2>Sets Completed</h2>
            </div>
            <div className="chart-center">
               <CircularProgress 
                 value={data.completedSets} 
                 max={data.recommendedSets} 
                 colorClass="sets-color"
                 icon="🏅"
               />
            </div>
          </div>

        </section>

        {/* Biomechanics and Environment */}
        <section className="sensors-panel">
          
          {/* Angle Graph */}
          <div className="premium-card angle-card">
            <div className="card-header flex-between">
              <div className="flex-center">
                <span className="header-icon">📐</span>
                <h2>Joint Angle Tracking</h2>
              </div>
              <div className={`angle-value ${getRiskClass()}`}>
                {data.angle}°
              </div>
            </div>
            
            <div className="live-chart">
              <svg viewBox="0 0 300 60" preserveAspectRatio="none">
                <path d={generatePath()} fill="none" strokeWidth="4" className={`chart-line ${getRiskClass()}`} />
              </svg>
              <div className="chart-grid"></div>
            </div>
          </div>

          {/* Environment */}
          <div className="environment-group">
            <div className="premium-card env-card">
              <div className="card-header">
                <span className="header-icon">🌡️</span>
                <h2>Core Temp</h2>
              </div>
              <div className="env-value">
                {data.temp}<span className="unit">°C</span>
              </div>
              <div className="bar-track">
                <div className="bar-fill temp-gradient" style={{ width: getProgressWidth(data.temp, 50) }}></div>
              </div>
            </div>

            <div className="premium-card env-card">
              <div className="card-header">
                <span className="header-icon">💧</span>
                <h2>Humidity</h2>
              </div>
              <div className="env-value">
                {data.humidity}<span className="unit">%</span>
              </div>
              <div className="bar-track">
                <div className="bar-fill hum-gradient" style={{ width: getProgressWidth(data.humidity, 100) }}></div>
              </div>
            </div>
          </div>

        </section>

        {/* AI Feedback */}
        <section className="feedback-panel">
          <div className="premium-card status-box">
             <p className="label">System Status</p>
             <h3 className={getRiskClass()}>{data.status}</h3>
          </div>
          
          <div className="premium-card status-box">
             <p className="label">Risk Level</p>
             <h3 className={getRiskClass()}>{data.risk}</h3>
          </div>

          <div className="premium-card advice-box">
             <p className="label">AI Actionable Advice</p>
             <h2 className="advice-text">{data.advice}</h2>
          </div>
        </section>

      </main>
    </div>
  );
}

export default App;