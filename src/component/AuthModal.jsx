import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';

// const API_URL = 'anishakhan-sbackendofportfolio.vercel.app';
const API_URL = 'https://anishakhan-sbackendofportfolio.vercel.app/api/auth';

function AuthModal({ isOpen, initialMode, onClose, onLoginSuccess }) {
  const [mode, setMode] = useState(initialMode || 'login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [profilePic, setProfilePic] = useState('');
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);
  const [loading, setLoading] = useState(false);

  const modalRef = useRef(null);

  // Modal khulne par smooth GSAP animation (setMode yahan se hata diya taake ESLint error na aaye)
  useEffect(() => {
    if (isOpen && modalRef.current) {
      gsap.fromTo(
        modalRef.current,
        { opacity: 0, scale: 0.9, y: 20 },
        { opacity: 1, scale: 1, y: 0, duration: 0.35, ease: 'power3.out' }
      );
    }
  }, [isOpen, mode]);

  if (!isOpen) return null;

  // Backend se connect karne wala Submit Handler
  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    setIsError(false);

    const url = mode === 'login' ? `${API_URL}/Login` : `${API_URL}/SignUp`;

    const payload =
      mode === 'login'
        ? { email, password }
        : { name, email, password, profile_pic: profilePic };

    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (response.ok) {
        setIsError(false);
        setMessage(data.massage || 'Success!');

        if (mode === 'login') {
          localStorage.setItem('token', data.token);
          localStorage.setItem('user', JSON.stringify(data.user));
          onLoginSuccess(data.user);
          setTimeout(() => {
            onClose();
          }, 800);
        } else {
          setTimeout(() => {
            setMode('login');
            setMessage('Account ban gaya! Ab Login karein.');
          }, 1000);
        }
      } else {
        setIsError(true);
        setMessage(data.massage || 'Kuch ghalat ho gaya!');
      }
    } catch {
      setIsError(true);
      setMessage('Backend server se rabta nahi ho saka! Check karein ke node server.js chal raha hai.');
    } finally {
      setLoading(false);
    }
  }

  const inputStyle = {
    width: '100%',
    padding: '12px 14px',
    borderRadius: '10px',
    border: '1px solid rgba(255, 255, 255, 0.25)',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    color: '#ffffff',
    fontSize: '0.95rem',
    outline: 'none',
    boxSizing: 'border-box',
  };

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.7)',
        backdropFilter: 'blur(8px)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 2000,
        padding: '16px',
        fontFamily: 'sans-serif',
      }}
    >
      <div
        ref={modalRef}
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: '420px',
          backgroundColor: 'rgba(25, 25, 35, 0.92)',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          borderRadius: '20px',
          padding: '28px',
          color: '#ffffff',
          boxShadow: '0 20px 50px rgba(0, 0, 0, 0.5)',
          position: 'relative',
        }}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '16px',
            right: '18px',
            background: 'none',
            border: 'none',
            color: '#ffffff',
            fontSize: '1.3rem',
            cursor: 'pointer',
          }}
        >
          ✕
        </button>

        <h2 style={{ margin: '0 0 6px 0', fontSize: '1.5rem' }}>
          {mode === 'login' ? 'Welcome Back' : 'Create Account'}
          <span style={{ color: '#ff0055' }}>.</span>
        </h2>
        <p style={{ margin: '0 0 20px 0', color: 'rgba(255,255,255,0.7)', fontSize: '0.9rem' }}>
          {mode === 'login'
            ? 'Apne account mein login karein'
            : 'Naya account banane ke liye details likhein'}
        </p>

        {/* Backend Message Alert */}
        {message && (
          <div
            style={{
              padding: '10px 14px',
              borderRadius: '10px',
              marginBottom: '16px',
              fontSize: '0.88rem',
              backgroundColor: isError ? 'rgba(255, 50, 50, 0.2)' : 'rgba(0, 200, 100, 0.2)',
              border: `1px solid ${isError ? '#ff4d4d' : '#00c864'}`,
              color: '#ffffff',
            }}
          >
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {mode === 'signup' && (
            <>
              <input
                type="text"
                placeholder="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                style={inputStyle}
                required
              />
              <input
                type="text"
                placeholder="Profile Picture URL (Optional)"
                value={profilePic}
                onChange={(e) => setProfilePic(e.target.value)}
                style={inputStyle}
              />
            </>
          )}

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={inputStyle}
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={inputStyle}
            required
          />

          <button
            type="submit"
            disabled={loading}
            style={{
              marginTop: '6px',
              padding: '12px',
              borderRadius: '999px',
              border: 'none',
              backgroundColor: '#ff0055',
              color: '#ffffff',
              fontWeight: '700',
              fontSize: '0.95rem',
              cursor: 'pointer',
              boxShadow: '0 4px 15px rgba(255, 0, 85, 0.4)',
            }}
          >
            {loading ? 'Please wait...' : mode === 'login' ? 'Login' : 'Sign Up'}
          </button>
        </form>

        <p style={{ marginTop: '18px', textAlign: 'center', fontSize: '0.9rem', color: 'rgba(255,255,255,0.8)' }}>
          {mode === 'login' ? 'Account nahi bana hua? ' : 'Pehle se account hai? '}
          <button
            type="button"
            onClick={() => {
              setMode(mode === 'login' ? 'signup' : 'login');
              setMessage('');
            }}
            style={{
              background: 'none',
              border: 'none',
              color: '#ff0055',
              fontWeight: '700',
              cursor: 'pointer',
              textDecoration: 'underline',
            }}
          >
            {mode === 'login' ? 'Sign up' : 'Login'}
          </button>
        </p>
      </div>
    </div>
  );
}

export default AuthModal;
