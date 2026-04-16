import React, { useState } from 'react';
import { loginOperative } from './utils/api.js';
import './styling/style.css'; 

const Auth = ({ onLoginSuccess }) => {
  const [mode, setMode] = useState('LOGIN'); 
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    const rawUsername = e.target.username.value.trim();
    const password = e.target.password?.value;
    const confirm = e.target.confirm_password?.value;
    const email = e.target.email?.value;

    // --- SECURITY VALIDATION ---
    if (rawUsername.length < 3) {
        setError("Username terlalu pendek (Min. 3).");
        return;
    }

    if (mode === 'REGISTER') {
      if (!email.includes('@') || !email.includes('.')) {
        setError("Format Gmail tidak valid.");
        return;
      }
      if (password.length < 5) {
        setError("Password terlalu lemah (Min. 5).");
        return;
      }
      if (password !== confirm) {
        setError("Password tidak cocok!");
        return;
      }
    }

    const role = mode === 'GUEST' ? 'guest' : 'member';
    
    // LOGIKA PREFIX: Tambahkan GS- jika mode GUEST
    const finalUsername = role === 'guest' ? `GS-${rawUsername}` : rawUsername;

    const result = await loginOperative(finalUsername, password, role, email);

    if (result.status === 'success') {
    // 1. Bersihkan laci lama agar tidak campur
    localStorage.clear(); 

    // 2. Masukkan identitas baru
    localStorage.setItem('netrunner_player', result.data.username);
    localStorage.setItem('netrunner_role', result.data.role);
    
    // 3. Masukkan statistik baru dari database
    localStorage.setItem('netrunner_level', result.data.current_level || 1);
    localStorage.setItem('netrunner_highscore', result.data.high_score || 0);
    localStorage.setItem('netrunner_best_time', result.data.best_time || 0);

    onLoginSuccess(result.data);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1 className="auth-title">NeTRunner Dungeon</h1>
        <p className="auth-subtitle">
          {mode === 'GUEST' ? 'Masuk tanpa jejak' : 
           mode === 'REGISTER' ? 'Daftar identitas baru' : 'Silakan masuk ke sistem'}
        </p>

        {error && <div className="error-box">!! {error} !!</div>}

        <form onSubmit={handleSubmit} className="auth-form">
          <input 
            name="username" 
            placeholder={mode === 'GUEST' ? "Nama Tamu" : "Username"} 
            required 
            className="auth-input" 
            autoFocus 
            maxLength={12} 
          />
          
          {mode === 'REGISTER' && (
            <input name="email" type="email" placeholder="Gmail Address" required className="auth-input" />
          )}

          {mode !== 'GUEST' && (
            <input name="password" type="password" placeholder="Password" required className="auth-input" />
          )}

          {mode === 'REGISTER' && (
            <input name="confirm_password" type="password" placeholder="Ulangi Password" required className="auth-input" />
          )}

          <button type="submit" className="auth-button">
            {mode === 'GUEST' ? 'Akses Tamu' : mode === 'REGISTER' ? 'Buat Akun' : 'Masuk'}
          </button>
        </form>

        <div className="auth-switch">
          <span onClick={() => {setMode('LOGIN'); setError('');}} className={mode === 'LOGIN' ? 'active' : ''}>Login</span>
          <span onClick={() => {setMode('REGISTER'); setError('');}} className={mode === 'REGISTER' ? 'active' : ''}>Daftar</span>
          <span onClick={() => {setMode('GUEST'); setError('');}} className={mode === 'GUEST' ? 'active' : ''}>Guest</span>
        </div>
      </div>
    </div>
  );
};

export default Auth;