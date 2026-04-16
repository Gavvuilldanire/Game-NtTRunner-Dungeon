import React, { useState, useEffect } from 'react';
import PhaserGame from './phasergame.jsx';
import Auth from './auth.jsx';
import { getLeaderboard } from './utils/api.js'; // Import fungsi leaderboard
import './styling/style.css'; 

const App = () => {
  const [user, setUser] = useState(null);
  const [view, setView] = useState('MENU'); 
  const [timer, setTimer] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [bestTime, setBestTime] = useState(0);
  const [level, setLevel] = useState(1);
  const [leaderboard, setLeaderboard] = useState([]);

  const formatTime = (seconds) => {
    if (!seconds || seconds <= 0) return "--:--:--";
    const h = Math.floor(seconds / 3600).toString().padStart(2, '0');
    const m = Math.floor((seconds % 3600) / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `${h}:${m}:${s}`;
  };

  // 1. REFRESH DATA SAAT PINDAH SCENE
  useEffect(() => {
    const savedName = localStorage.getItem('netrunner_player');
    if (savedName) {
      setUser({
        username: savedName,
        role: localStorage.getItem('netrunner_role') || 'member'
      });
      
      setHighScore(parseInt(localStorage.getItem('netrunner_highscore')) || 0);
      setBestTime(parseInt(localStorage.getItem('netrunner_best_time')) || 0);
      setLevel(parseInt(localStorage.getItem('netrunner_level')) || 1);
    }
  }, [view]);

  // 2. TIMER LOGIC
  useEffect(() => {
    let interval;
    if (view === 'PLAYING') {
      interval = setInterval(() => {
        setTimer((prev) => {
          const next = prev + 1;
          localStorage.setItem('netrunner_current_timer', next);
          return next;
        });
      }, 1000);
    } else {
      setTimer(0);
      localStorage.setItem('netrunner_current_timer', 0);
    }
    return () => clearInterval(interval);
  }, [view]);

  // 3. FUNGSI LEADERBOARD
  const handleShowLeaderboard = async () => {
    const data = await getLeaderboard();
    setLeaderboard(data);
    setView('LEADERBOARD');
  };

  const handleLoginSuccess = (userData) => {
    localStorage.setItem('netrunner_player', userData.username);
    localStorage.setItem('netrunner_role', userData.role);
    localStorage.setItem('netrunner_level', userData.current_level || 1);
    localStorage.setItem('netrunner_highscore', userData.high_score || 0);
    localStorage.setItem('netrunner_best_time', userData.best_time || 0);
    
    setUser(userData);
    setView('MENU');
  };

  const handleLogout = () => {
    localStorage.clear();
    setUser(null);
    setView('MENU');
  };

  if (!user) return <Auth onLoginSuccess={handleLoginSuccess} />;

  // --- VIEW: LEADERBOARD ---
  if (view === 'LEADERBOARD') {
    return (
      <div className="auth-container">
        <div className="auth-card">
          <h1 className="auth-title">TOP 5 OPERATIVES</h1>
          <p className="auth-subtitle">Hanya Member Terverifikasi</p>
          <div className="stats-container">
            {leaderboard.length > 0 ? leaderboard.map((player, index) => (
              <div key={index} className="stat-item leaderboard-row">
                <span className="stat-label">#{index + 1} {player.username}</span>
                <span className="stat-value highlight">{player.high_score} PTS</span>
              </div>
            )) : <p className="stat-label">Belum ada data...</p>}
          </div>
          <div className="auth-form">
            <button onClick={() => setView('MENU')} className="auth-button">KEMBALI</button>
          </div>
        </div>
      </div>
    );
  }

  // --- VIEW: MENU (DASHBOARD) ---
  if (view === 'MENU') {
    return (
      <div className="auth-container">
        <div className="auth-card dashboard-card">
          <h1 className="auth-title">DASHBOARD</h1>
          <p className="auth-subtitle">Status Operative saat ini</p>
          
          <div className="stats-container">
            <div className="stat-item">
              <span className="stat-label">Username</span>
              <span className="stat-value highlight">{user.username}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Status</span>
              <span className="stat-value">{user.role.toUpperCase()}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Level</span>
              <span className="stat-value highlight">LVL {level}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Skor Terbaik</span>
              <span className="stat-value score-text">{highScore} PTS</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Waktu Terbaik</span>
              <span className="stat-value score-text">{formatTime(bestTime)}</span>
            </div>
          </div>

          <div className="auth-form">
            <button onClick={() => setView('PLAYING')} className="auth-button">MULAI PERMAINAN</button>
            <button onClick={handleShowLeaderboard} className="auth-button secondary-btn">LEADERBOARD</button>
            <button onClick={handleLogout} className="logout-button">LOGOUT</button>
          </div>
        </div>
      </div>
    );
  }

  // --- VIEW: PLAYING (PHASER) ---
  return (
    <div className="game-layout">
      <div className="game-hud">
        <div className="hud-info">
          <span>OPERATIVE: <b className="highlight">{user.username}</b></span>
          <span>TIME: <b className="score-text">{formatTime(timer)}</b></span>
        </div>
        <button onClick={() => setView('MENU')} className="abort-button">BERHENTI</button>
      </div>
      <div id="game-container">
        <PhaserGame />
      </div>
    </div>
  );
};

export default App;