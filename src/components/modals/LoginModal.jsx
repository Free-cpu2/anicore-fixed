// src/components/Modals/LoginModal.jsx
import React, { useState, useRef, useEffect } from 'react';
// CSS faylini import qilish shart emas, chunki App.jsx dan import qilingan bo'ladi.
// Agar alohida fayl bo'lsa, import qilishingiz mumkin: import './LoginModal.css';

const LoginModal = ({ onClose, onSwitchToSignup }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const modalRef = useRef(null);

  // Modalni yopish (onClickOutside)
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (modalRef.current && !modalRef.current.contains(event.target)) {
        onClose();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [onClose]);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Bu yerda haqiqiy login logikasi bo'lishi kerak
    console.log('Login attempt with:', { email, password, rememberMe });
    // Misol uchun, onLogin prop orqali App.jsx ga ma'lumot yuborish mumkin edi
    // onLogin({ email }); // Agar App.jsx dan onLogin prop kelgani bo'lsa
    // onClose(); // Modalni yopish
    // Hozircha faqat console.log va modal yopilmasin
  };

  return (
    <div className="modal-overlay">
      <div className="modal" ref={modalRef}>
        {/* Logo va sarlavha */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          padding: '2rem 2rem 1rem 2rem'
        }}>
          <div className="logo" style={{ marginBottom: '0.5rem' }}>
            <img
              src="https://raw.githubusercontent.com/anicore-org/logo/main/anicore-logo.svg"
              alt="AniCore Logo"
              style={{ width: '80px', height: '80px', borderRadius: '50%' }}
            />
          </div>
          <h2 style={{ margin: '0.5rem 0 1.5rem 0', fontSize: '1.5rem', fontWeight: 'bold' }}>
            Log in to AniCore
          </h2>
        </div>

        {/* Forma */}
        <form onSubmit={handleSubmit} style={{ padding: '0 2rem 2rem 2rem' }}>
          {/* Email input */}
          <div className="input-group" style={{ marginBottom: '1rem' }}>
            <i className="fas fa-envelope" style={{ marginRight: '0.5rem' }}></i>
            <input
              type="email"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={{
                width: '100%',
                background: 'none',
                border: 'none',
                outline: 'none',
                color: 'var(--bg-secondary)', // App.css dagi rang
                fontSize: '1rem'
              }}
            />
          </div>

          {/* Password input */}
          <div className="input-group" style={{ marginBottom: '1rem' }}>
            <i className="fas fa-lock" style={{ marginRight: '0.5rem' }}></i>
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={{
                width: '100%',
                background: 'none',
                border: 'none',
                outline: 'none',
                color: 'var(--bg-secondary)', // App.css dagi rang
                fontSize: '1rem'
              }}
            />
          </div>

          {/* Remember me & Forgot password */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '1.5rem',
            fontSize: '0.9rem'
          }}>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <input
                type="checkbox"
                id="rememberMe"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                style={{ marginRight: '0.5rem' }}
              />
              <label htmlFor="rememberMe" style={{ color: 'var(--text-primary)' }}>Remember me</label>
            </div>
            <a
              href="#"
              onClick={(e) => e.preventDefault()}
              style={{ color: 'var(--accent-color)', textDecoration: 'none' }}
            >
              Forgot password
            </a>
          </div>

          {/* Login button */}
          <button
            type="submit"
            className="btn-log-in"
            style={{ width: '100%', padding: '0.8rem', fontSize: '1rem' }}
          >
            Login
          </button>

          {/* Sign up link */}
          <p style={{
            textAlign: 'center',
            marginTop: '1rem',
            fontSize: '0.9rem',
            color: 'var(--text-secondary)'
          }}>
            Don't have an account?{' '}
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                onSwitchToSignup();
              }}
              style={{ color: 'var(--accent-color)', textDecoration: 'none', fontWeight: '500' }}
            >
              Sign up
            </a>
          </p>
        </form>
      </div>
    </div>
  );
};

export default LoginModal;