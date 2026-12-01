import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import toast from 'react-hot-toast';
import { FiSun, FiMoon, FiLogOut, FiHelpCircle, FiSettings, FiHome, FiCheckSquare, FiCalendar, FiBookOpen, FiBarChart2, FiTarget, FiFileText, FiMessageSquare, FiGlobe, FiStar, FiDollarSign, FiInfo, FiBriefcase, FiUsers, FiCode, FiShield, FiLock, FiLayers, FiMenu, FiX } from 'react-icons/fi';

export default function Sidebar() {
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => { document.body.setAttribute('data-theme', theme); }, [theme]);

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    document.body.setAttribute('data-theme', newTheme);
  };

  const handleLogoutClick = () => setShowLogoutModal(true);

  const confirmLogout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('isGuest');
    setShowLogoutModal(false);
    toast.success('Logged out successfully!');
    window.location.href = '/';
  };

  const mainMenu = [
    { name: 'Dashboard', path: '/dashboard', icon: <FiHome /> },
    { name: 'Assignments', path: '/my-tasks', icon: <FiCheckSquare /> },
    { name: 'Calendar', path: '/calendar', icon: <FiCalendar /> },
    { name: 'Courses', path: '/courses', icon: <FiBookOpen /> },
    { name: 'Progress', path: '/analytics', icon: <FiBarChart2 /> },
    { name: 'Focus Mode', path: '/focus', icon: <FiTarget /> },
  ];
  const resourcesMenu = [
    { name: 'Study Notes', path: '/notes', icon: <FiFileText /> },
    { name: 'Forum', path: '/forum', icon: <FiMessageSquare /> },
    { name: 'Community', path: '/community', icon: <FiGlobe /> },
    { name: 'Help Center', path: '/help', icon: <FiHelpCircle /> },
    { name: 'Reviews', path: '/reviews', icon: <FiStar /> },
  ];
  const quickLinks = [
    { name: 'Pricing', path: '/pricing', icon: <FiDollarSign /> },
    { name: 'About Us', path: '/about', icon: <FiInfo /> },
    { name: 'Features', path: '/features', icon: <FiLayers /> },
    { name: 'Universities', path: '/universities', icon: <FiBriefcase /> },
    { name: 'Careers', path: '/careers', icon: <FiUsers /> },
    { name: 'Study Groups', path: '/study-groups', icon: <FiUsers /> },
    { name: 'Developers', path: '/developers', icon: <FiCode /> },
    { name: 'Privacy', path: '/privacy', icon: <FiShield /> },
    { name: 'Terms', path: '/terms', icon: <FiLock /> },
  ];

  return (
    <>
      <button onClick={() => setIsMobileOpen(true)} className="mobile-hamburger" style={{ display: 'none', position: 'fixed', top: '15px', left: '15px', zIndex: 1001, background: '#0f172a', color: 'white', border: 'none', padding: '10px', borderRadius: '8px', cursor: 'pointer' }}>
        <FiMenu size={20} />
      </button>

      <aside className={`sidebar ${isMobileOpen ? 'mobile-open' : ''}`}>
        <div style={{ padding: '20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid #1e293b' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ fontSize: '28px' }}>🎓</div>
            <div>
              <h2 style={{ fontSize: '18px', fontWeight: '800', margin: 0, background: 'linear-gradient(90deg, #ffffff, #ccfbf1)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>DeadlineGuard</h2>
              <p style={{ color: '#2dd4bf', fontSize: '11px', margin: 0, fontWeight: '600' }}>Assignment Tracker</p>
            </div>
          </div>
          <button onClick={() => setIsMobileOpen(false)} className="mobile-close" style={{ display: 'none', background: 'transparent', border: 'none', color: 'white', cursor: 'pointer', fontSize: '24px' }}><FiX /></button>
        </div>

        <div className="sidebar-scroll-area">
          <p style={{ color: '#475569', fontSize: '11px', fontWeight: '700', textTransform: 'uppercase', margin: '10px 0 10px 10px' }}>Main Menu</p>
          <nav style={{ display: 'flex', flexDirection: 'column', gap: '2px', marginBottom: '20px' }}>
            {mainMenu.map(item => <NavLink key={item.name} to={item.path} className={({ isActive }) => isActive ? 'sidebar-link active' : 'sidebar-link'} onClick={() => setIsMobileOpen(false)}><span>{item.icon}</span> {item.name}</NavLink>)}
          </nav>
          <p style={{ color: '#475569', fontSize: '11px', fontWeight: '700', textTransform: 'uppercase', margin: '10px 0 10px 10px' }}>Resources</p>
          <nav style={{ display: 'flex', flexDirection: 'column', gap: '2px', marginBottom: '20px' }}>
            {resourcesMenu.map(item => <NavLink key={item.name} to={item.path} className={({ isActive }) => isActive ? 'sidebar-link active' : 'sidebar-link'} onClick={() => setIsMobileOpen(false)}><span>{item.icon}</span> {item.name}</NavLink>)}
          </nav>
          <p style={{ color: '#475569', fontSize: '11px', fontWeight: '700', textTransform: 'uppercase', margin: '10px 0 10px 10px' }}>Quick Links</p>
          <nav style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
            {quickLinks.map(item => <NavLink key={item.name} to={item.path} className={({ isActive }) => isActive ? 'sidebar-link active' : 'sidebar-link'} onClick={() => setIsMobileOpen(false)}><span>{item.icon}</span> {item.name}</NavLink>)}
          </nav>
        </div>

        <div style={{ padding: '15px', borderTop: '1px solid #1e293b' }}>
          <NavLink to="/settings" className={({ isActive }) => isActive ? 'sidebar-link active' : 'sidebar-link'} onClick={() => setIsMobileOpen(false)}><span><FiSettings /></span> Settings</NavLink>
          <div onClick={toggleTheme} className="sidebar-link" style={{ cursor: 'pointer' }}><span>{theme === 'dark' ? <FiSun /> : <FiMoon />}</span> {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</div>
          <div onClick={handleLogoutClick} className="sidebar-link" style={{ color: '#f87171', cursor: 'pointer' }}><span><FiLogOut /></span> Log Out</div>
        </div>
      </aside>

      {isMobileOpen && <div onClick={() => setIsMobileOpen(false)} style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(15, 23, 42, 0.5)', zIndex: 999 }} className="mobile-overlay"></div>}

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