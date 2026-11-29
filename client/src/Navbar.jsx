import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import toast from 'react-hot-toast';
import { FiSun, FiMoon, FiLogOut } from 'react-icons/fi';

export default function Navbar() {
  const [user, setUser] = useState(null);
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');
  const location = useLocation();
  const [isProductOpen, setIsProductOpen] = useState(false);
  const [isResourcesOpen, setIsResourcesOpen] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    const isGuest = localStorage.getItem('isGuest');

    // Jodi real user thake ar guest na hoy, tokhon user set koro
    if (storedUser && !isGuest) {
      try {
        const parsedUser = JSON.parse(storedUser);
        if (parsedUser && parsedUser.name) {
          setUser(parsedUser);
        } else {
          setUser(null);
        }
      } catch (error) {
        setUser(null);
      }
    } else {
      setUser(null);
    }

    document.body.setAttribute('data-theme', theme);
  }, [theme, location.pathname]);

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    document.body.setAttribute('data-theme', newTheme);
  };

  const handleLogoutClick = () => setShowLogoutModal(true);

  const confirmLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.removeItem('isGuest');
    setUser(null);
    setShowLogoutModal(false);
    toast.success('Logged out successfully!');
    window.location.href = '/';
  };

  const appPages = ['/dashboard', '/my-tasks', '/calendar', '/analytics', '/settings', '/courses', '/notes', '/focus', '/cgpa', '/forum', '/attendance'];
  const isInsideApp = appPages.includes(location.pathname);

  return (
    <>
      <nav className="navbar">
        <div className="nav-left">
          <Link to="/" className="logo">
            <span className="text-logo" style={{ background: 'linear-gradient(90deg, #0d9488, #0ea5e9)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', fontSize: '24px', fontWeight: '800' }}>
              DeadlineGuard
            </span>
          </Link>

          <div className="nav-links">
            {/* PRODUCT DROPDOWN */}
            <div className="dropdown" onMouseEnter={() => setIsProductOpen(true)} onMouseLeave={() => setIsProductOpen(false)}>
              <span className="dropdown-trigger">Product ▾</span>
              {isProductOpen && (
                <div className="dropdown-menu product-menu">
                  <div className="menu-header">
                    <span className="menu-title">Features</span>
                    <Link to="/features" className="see-all">See all features →</Link>
                  </div>
                  <div className="product-cards">
                    <div className="menu-card"><div className="menu-icon">📝</div><h3>Capture</h3><p>Bring all your assignments into one organized system of record.</p></div>
                    <div className="menu-card"><div className="menu-icon">🔍</div><h3>Find</h3><p>Get answers instantly—search by course, priority, or deadline.</p></div>
                    <div className="menu-card"><div className="menu-icon">⚙️</div><h3>Automate</h3><p>Keep work moving 24/7 with automated email reminders.</p></div>
                  </div>
                </div>
              )}
            </div>

            {/* RESOURCES DROPDOWN */}
            <div className="dropdown" onMouseEnter={() => setIsResourcesOpen(true)} onMouseLeave={() => setIsResourcesOpen(false)}>
              <span className="dropdown-trigger">Resources ▾</span>
              {isResourcesOpen && (
                <div className="dropdown-menu resources-menu">
                  <div className="dropdown-column">
                    <span className="dropdown-header">DeadlineGuard for</span>
                    <Link to="/about" className="dropdown-item bold">Students</Link>
                    <Link to="/universities" className="dropdown-item bold">Universities</Link>
                  </div>
                  <div className="dropdown-column">
                    <span className="dropdown-header">Discover</span>
                    <Link to="/pricing" className="dropdown-item">Pricing</Link>
                    <Link to="/community" className="dropdown-item">Community</Link>
                  </div>
                  <div className="dropdown-column">
                    <span className="dropdown-header">Learn</span>
                    <Link to="/help" className="dropdown-item">Help Center</Link>
                    <Link to="/about" className="dropdown-item">About Us</Link>
                  </div>
                </div>
              )}
            </div>
            <Link to="/pricing">Pricing</Link>
          </div>
        </div>

        <div className="nav-right">
          <button onClick={toggleTheme} className="theme-toggle" title="Toggle Theme" style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--text-main)' }}>
            {theme === 'dark' ? <FiSun size={20} /> : <FiMoon size={20} />}
          </button>

          {user ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
              <span style={{ color: '#0d9488', fontWeight: '600', fontSize: '15px' }}>Hi, {user.name}</span>
              {!isInsideApp && <Link to="/dashboard" className="btn-primary" style={{ padding: '8px 20px', fontSize: '14px' }}>Go to Dashboard</Link>}
              <button onClick={handleLogoutClick} style={{ color: '#ef4444', fontWeight: '600', fontSize: '14px', display: 'flex', alignItems: 'center', gap: '5px', cursor: 'pointer', background: 'transparent', border: 'none' }}>
                <FiLogOut /> Logout
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
              <Link to="/login" className="btn-login">Log in</Link>
              <Link to="/register" className="btn-primary" style={{ padding: '8px 20px', fontSize: '14px' }}>Get DeadlineGuard free</Link>
            </div>
          )}
        </div>
      </nav>

      {/* Logout Confirmation Modal */}
      {showLogoutModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(15, 23, 42, 0.6)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 9999, padding: '20px' }}>
          <div style={{ background: 'white', padding: '30px', borderRadius: '16px', width: '100%', maxWidth: '380px', textAlign: 'center' }}>
            <div style={{ fontSize: '40px', marginBottom: '15px' }}>🚪</div>
            <h2 style={{ fontSize: '20px', fontWeight: '700', color: '#0f172a', marginBottom: '10px' }}>Are you sure?</h2>
            <p style={{ color: '#64748b', fontSize: '14px', marginBottom: '25px' }}>Do you really want to log out?</p>
            <div style={{ display: 'flex', gap: '10px' }}>
              <button onClick={() => setShowLogoutModal(false)} style={{ flex: 1, padding: '12px', background: '#f1f5f9', color: '#475569', border: 'none', borderRadius: '8px', fontWeight: '600', cursor: 'pointer' }}>Cancel</button>
              <button onClick={confirmLogout} style={{ flex: 1, padding: '12px', background: '#ef4444', color: 'white', border: 'none', borderRadius: '8px', fontWeight: '600', cursor: 'pointer' }}>Yes, Log Out</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}