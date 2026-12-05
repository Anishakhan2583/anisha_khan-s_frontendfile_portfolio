import { useState, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import AuthModal from './AuthModal'; // AuthModal ko import kiya

gsap.registerPlugin(ScrollToPlugin);

function Navbar() {
  const [activeSection, setActiveSection] = useState('#Home');
  const [hoveredLink, setHoveredLink] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 820);

  // Auth States (Login/Signup Modal aur Logged-in User ke liye)
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState('login');
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('user');
    return saved ? JSON.parse(saved) : null;
  });

  // Logout Function
  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    setMenuOpen(false);
  };

  // Modal kholne ka function
  const openAuthModal = (e, mode) => {
    e.preventDefault();
    setAuthMode(mode);
    setAuthOpen(true);
    setMenuOpen(false);
  };

  // Screen size check karna taake mobile par hamburger menu aaye
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 820);
      if (window.innerWidth > 820) setMenuOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Scroll karne par khud pata lagana ke user kis section par hai
  useEffect(() => {
    const sections = ['#Home', '#Work', '#About', '#Contact'];

    const handleScroll = () => {
      const scrollPos = window.scrollY + 150;
      for (let id of sections) {
        const el = document.querySelector(id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e, targetId) => {
    e.preventDefault();
    setActiveSection(targetId);
    setMenuOpen(false);

    const targetEl = document.querySelector(targetId);
    if (targetEl) {
      gsap.to(window, {
        duration: 1.2,
        scrollTo: {
          y: targetId,
          offsetY: 70,
        },
        ease: 'power3.inOut',
      });
    }
  };

  const navItems = [
    { label: 'Home', href: '#Home' },
    { label: 'Work', href: '#Work' },
    { label: 'About', href: '#About' },
  ];

  const getLinkStyle = (href) => {
    const isActive = activeSection === href;
    const isHovered = hoveredLink === href;
    const highlight = isActive || isHovered;

    return {
      color: highlight ? '#ff0055' : '#ffffff',
      textDecoration: 'none',
      fontWeight: isActive ? '700' : '500',
      fontSize: '0.95rem',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      position: 'relative',
      padding: '6px 4px',
      textShadow: highlight ? '0 0 14px rgba(255, 0, 85, 0.5)' : 'none',
    };
  };

  return (
    <>
      <nav
        style={{
          backgroundColor: 'rgba(255, 255, 255, 0.24)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.35)',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.25)',
          padding: '14px 6%',
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          width: '100%',
          boxSizing: 'border-box',
          zIndex: 1000,
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            maxWidth: '1300px',
            margin: '0 auto',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          {/* Left Side: Brand Logo + Navigation Links */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '32px' }}>
            <a
              href="#Home"
              onClick={(e) => handleLinkClick(e, '#Home')}
              style={{
                color: '#ffffff',
                textDecoration: 'none',
                fontWeight: '800',
                fontSize: '1.25rem',
                letterSpacing: '1px',
              }}
            >
              ANISHA<span style={{ color: '#ff0055' }}>.</span>
            </a>

            {/* Desktop Nav Links */}
            {!isMobile && (
              <ul
                style={{
                  listStyle: 'none',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '26px',
                  margin: 0,
                  padding: 0,
                }}
              >
                {navItems.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={(e) => handleLinkClick(e, item.href)}
                      onMouseEnter={() => setHoveredLink(item.href)}
                      onMouseLeave={() => setHoveredLink(null)}
                      style={getLinkStyle(item.href)}
                    >
                      {item.label}
                      {activeSection === item.href && (
                        <span
                          style={{
                            position: 'absolute',
                            bottom: 0,
                            left: 0,
                            right: 0,
                            height: '2px',
                            backgroundColor: '#ff0055',
                            borderRadius: '2px',
                          }}
                        />
                      )}
                    </a>
                  </li>
                ))}

                <li>
                  <a
                    href="#Contact"
                    onClick={(e) => handleLinkClick(e, '#Contact')}
                    onMouseEnter={() => setHoveredLink('#Contact')}
                    onMouseLeave={() => setHoveredLink(null)}
                    style={{
                      color: '#ffffff',
                      textDecoration: 'none',
                      backgroundColor: hoveredLink === '#Contact' ? '#e6004c' : '#ff0055',
                      padding: '8px 18px',
                      borderRadius: '999px',
                      fontWeight: '600',
                      fontSize: '0.9rem',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                      boxShadow: '0 4px 15px rgba(255, 0, 85, 0.35)',
                    }}
                  >
                    Let&apos;s Talk
                  </a>
                </li>
              </ul>
            )}
          </div>

          {/* Right Side: Desktop Auth Buttons OR User Profile OR Mobile Hamburger */}
          {!isMobile ? (
            user ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <span style={{ color: '#ffffff', fontWeight: '600', fontSize: '0.95rem' }}>
                  Hi, {user.name}
                </span>
                <button
                  onClick={handleLogout}
                  style={{
                    color: '#ffffff',
                    backgroundColor: '#ff0055',
                    border: 'none',
                    padding: '8px 18px',
                    borderRadius: '999px',
                    fontWeight: '600',
                    fontSize: '0.9rem',
                    cursor: 'pointer',
                    boxShadow: '0 4px 15px rgba(255, 0, 85, 0.35)',
                  }}
                >
                  Logout
                </button>
              </div>
            ) : (
              <ul
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  listStyle: 'none',
                  margin: 0,
                  padding: 0,
                }}
              >
                <li>
                  <a
                    href="#Login"
                    onClick={(e) => openAuthModal(e, 'login')}
                    onMouseEnter={() => setHoveredLink('#Login')}
                    onMouseLeave={() => setHoveredLink(null)}
                    style={{
                      color: hoveredLink === '#Login' ? '#ff0055' : '#ffffff',
                      textDecoration: 'none',
                      backgroundColor: 'rgba(255, 255, 255, 0.12)',
                      border: '1px solid rgba(255, 255, 255, 0.25)',
                      padding: '8px 18px',
                      borderRadius: '999px',
                      fontWeight: '600',
                      fontSize: '0.9rem',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                    }}
                  >
                    Login
                  </a>
                </li>
                <li>
                  <a
                    href="#Signup"
                    onClick={(e) => openAuthModal(e, 'signup')}
                    onMouseEnter={() => setHoveredLink('#Signup')}
                    onMouseLeave={() => setHoveredLink(null)}
                    style={{
                      color: '#ffffff',
                      textDecoration: 'none',
                      backgroundColor: hoveredLink === '#Signup' ? '#e6004c' : '#ff0055',
                      padding: '8px 18px',
                      borderRadius: '999px',
                      fontWeight: '600',
                      fontSize: '0.9rem',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                                            boxShadow: '0 4px 15px rgba(255, 0, 85, 0.35)',
                    }}
                  >
                    Sign up
                  </a>
                </li>
              </ul>
            )
          ) : (
            /* Mobile Hamburger Button */
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              style={{
                background: 'none',
                border: 'none',
                color: '#ffffff',
                fontSize: '1.6rem',
                cursor: 'pointer',
              }}
            >
              {menuOpen ? '✕' : '☰'}
            </button>
          )}
        </div>

        {/* Mobile Dropdown Menu */}
        {isMobile && menuOpen && (
          <div
            style={{
              marginTop: '16px',
              paddingTop: '16px',
              borderTop: '1px solid rgba(255, 255, 255, 0.2)',
              display: 'flex',
              flexDirection: 'column',
              gap: '14px',
            }}
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.href)}
                style={getLinkStyle(item.href)}
              >
                {item.label}
              </a>
            ))}

            <a
              href="#Contact"
              onClick={(e) => handleLinkClick(e, '#Contact')}
              style={{
                color: '#ffffff',
                textDecoration: 'none',
                backgroundColor: '#ff0055',
                padding: '9px 18px',
                borderRadius: '999px',
                fontWeight: '600',
                fontSize: '0.9rem',
                textAlign: 'center',
              }}
            >
              Let&apos;s Talk
            </a>

            {user ? (
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '8px' }}>
                <span style={{ color: '#ffffff', fontWeight: '600' }}>Hi, {user.name}</span>
                <button
                  onClick={handleLogout}
                  style={{
                    color: '#ffffff',
                    backgroundColor: '#ff0055',
                    border: 'none',
                    padding: '8px 18px',
                    borderRadius: '999px',
                    fontWeight: '600',
                    cursor: 'pointer',
                  }}
                >
                  Logout
                </button>
              </div>
            ) : (
              <div style={{ display: 'flex', gap: '10px', marginTop: '8px' }}>
                <a
                  href="#Login"
                  onClick={(e) => openAuthModal(e, 'login')}
                  style={{
                    flex: 1,
                    textAlign: 'center',
                    color: '#ffffff',
                    textDecoration: 'none',
                    backgroundColor: 'rgba(255, 255, 255, 0.12)',
                    border: '1px solid rgba(255, 255, 255, 0.25)',
                    padding: '9px 18px',
                    borderRadius: '999px',
                    fontWeight: '600',
                    fontSize: '0.9rem',
                  }}
                >
                  Login
                </a>

                <a
                  href="#Signup"
                  onClick={(e) => openAuthModal(e, 'signup')}
                  style={{
                    flex: 1,
                    textAlign: 'center',
                    color: '#ffffff',
                    textDecoration: 'none',
                    backgroundColor: '#ff0055',
                    padding: '9px 18px',
                    borderRadius: '999px',
                    fontWeight: '600',
                    fontSize: '0.9rem',
                  }}
                >
                  Sign up
                </a>
              </div>
            )}
          </div>
        )}
      </nav>

      {/* Login & Sign Up Popup Modal */}
           <AuthModal
        key={authMode}
        isOpen={authOpen}
        initialMode={authMode}
        onClose={() => setAuthOpen(false)}
        onLoginSuccess={(loggedInUser) => setUser(loggedInUser)}
      />

    </>
  );
}

export default Navbar;
