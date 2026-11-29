import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { FiArrowRight, FiCheckCircle, FiSearch, FiSettings, FiZap } from 'react-icons/fi';

export default function LandingPage() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [hoverBtn1, setHoverBtn1] = useState(false);
  const [hoverBtn2, setHoverBtn2] = useState(false);

  useEffect(() => {
    try {
      const storedUser = localStorage.getItem('user');
      if (storedUser) setUser(JSON.parse(storedUser));
    } catch (error) {
      console.error('User data error:', error);
    }
  }, []);

  // Go to Dashboard: Real login required
  const handleGetFree = () => {
    if (user) navigate('/dashboard');
    else navigate('/login');
  };

  // View Demo: Guest mode (No login needed, read-only)
  const handleViewDemo = () => {
    navigate('/demo');
  };

  return (
    <div style={{ background: '#f8fafc', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      
      {/* ===== HERO SECTION ===== */}
      <section style={{ 
        display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', 
        padding: '80px 20px 60px', maxWidth: '900px', margin: '0 auto'
      }}>
        
        <div style={{ 
          background: '#f0fdfa', color: '#0d9488', padding: '8px 16px', borderRadius: '50px', 
          fontSize: '14px', fontWeight: '600', marginBottom: '25px', display: 'flex', alignItems: 'center', gap: '8px'
        }}>
          <FiZap /> Smart Workspace for Students
        </div>

        <h1 style={{ fontSize: '56px', lineHeight: '1.1', marginBottom: '25px', color: '#0f172a', fontWeight: '800', letterSpacing: '-1px' }}>
          Where students and <br />
          <span style={{ color: '#0d9488' }}>deadlines meet.</span>
        </h1>
        
        <p style={{ fontSize: '18px', color: '#64748b', maxWidth: '600px', marginBottom: '40px', lineHeight: '1.6' }}>
          Track assignments, manage deadlines, and automate your academic life with a smart workspace built for students.
        </p>

        <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap', justifyContent: 'center' }}>
          <button 
            onClick={handleGetFree}
            onMouseEnter={() => setHoverBtn1(true)} 
            onMouseLeave={() => setHoverBtn1(false)}
            style={{ 
              padding: '16px 32px', fontSize: '16px', borderRadius: '50px', 
              background: hoverBtn1 ? '#0f766e' : '#0d9488', 
              color: 'white', fontWeight: '600', border: 'none', cursor: 'pointer',
              display: 'flex', alignItems: 'center', gap: '10px', 
              boxShadow: hoverBtn1 ? '0 15px 30px rgba(13, 148, 136, 0.4)' : '0 10px 25px rgba(13, 148, 136, 0.3)',
              transform: hoverBtn1 ? 'translateY(-3px)' : 'translateY(0)', transition: 'all 0.2s'
            }}
          >
            {user ? 'Go to Dashboard' : 'Get DeadlineGuard Free'} <FiArrowRight />
          </button>
          
          <button 
            onClick={handleViewDemo}
            onMouseEnter={() => setHoverBtn2(true)} 
            onMouseLeave={() => setHoverBtn2(false)}
            style={{ 
              padding: '16px 32px', fontSize: '16px', borderRadius: '50px', 
              border: hoverBtn2 ? '2px solid #0d9488' : '2px solid #e2e8f0', 
              background: 'white', color: hoverBtn2 ? '#0d9488' : '#0f172a', fontWeight: '600', cursor: 'pointer',
              display: 'flex', alignItems: 'center', gap: '10px', transition: 'all 0.2s',
              transform: hoverBtn2 ? 'translateY(-3px)' : 'translateY(0)',
              boxShadow: hoverBtn2 ? '0 10px 20px rgba(0,0,0,0.05)' : 'none'
            }}
          >
            View Demo
          </button>
        </div>
      </section>

      {/* ===== FEATURES SECTION ===== */}
      <section style={{ maxWidth: '1100px', margin: '0 auto', padding: '60px 20px', width: '100%' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '50px', flexWrap: 'wrap', gap: '20px' }}>
          <div>
            <h2 style={{ fontSize: '36px', fontWeight: '800', color: '#0f172a', marginBottom: '15px' }}>Everything you need to succeed</h2>
            <p style={{ color: '#64748b', fontSize: '16px' }}>Powerful features designed to help you stay on track.</p>
          </div>
          <Link to="/features" style={{ color: '#0d9488', fontSize: '16px', fontWeight: '600', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px' }}>
            See all features <FiArrowRight />
          </Link>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px', width: '100%' }}>
          <div style={{ padding: '40px 30px', borderRadius: '24px', background: 'white', border: '1px solid #e2e8f0', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div style={{ width: '70px', height: '70px', background: '#f0fdfa', color: '#0d9488', borderRadius: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '30px', marginBottom: '20px' }}><FiCheckCircle /></div>
            <h3 style={{ fontSize: '20px', fontWeight: '700', color: '#0f172a', marginBottom: '10px' }}>Capture</h3>
            <p style={{ color: '#64748b', fontSize: '15px', lineHeight: '1.6' }}>Bring all your assignments into one organized system of record.</p>
          </div>
          <div style={{ padding: '40px 30px', borderRadius: '24px', background: 'white', border: '1px solid #e2e8f0', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div style={{ width: '70px', height: '70px', background: '#e0f2fe', color: '#0284c7', borderRadius: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '30px', marginBottom: '20px' }}><FiSearch /></div>
            <h3 style={{ fontSize: '20px', fontWeight: '700', color: '#0f172a', marginBottom: '10px' }}>Find</h3>
            <p style={{ color: '#64748b', fontSize: '15px', lineHeight: '1.6' }}>Get answers instantly—search by course, priority, or deadline.</p>
          </div>
          <div style={{ padding: '40px 30px', borderRadius: '24px', background: 'white', border: '1px solid #e2e8f0', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div style={{ width: '70px', height: '70px', background: '#fef3c7', color: '#d97706', borderRadius: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '30px', marginBottom: '20px' }}><FiSettings /></div>
            <h3 style={{ fontSize: '20px', fontWeight: '700', color: '#0f172a', marginBottom: '10px' }}>Automate</h3>
            <p style={{ color: '#64748b', fontSize: '15px', lineHeight: '1.6' }}>Keep work moving 24/7 with automated email reminders.</p>
          </div>
        </div>
      </section>

      {/* ===== CTA SECTION ===== */}
      <section style={{ 
        background: '#0f172a', borderRadius: '32px', maxWidth: '1100px', margin: '40px auto 80px', 
        padding: '60px 40px', textAlign: 'center', color: 'white', width: '100%'
      }}>
        <h2 style={{ fontSize: '36px', fontWeight: '800', marginBottom: '15px' }}>Ready to ace your semester?</h2>
        <p style={{ fontSize: '18px', color: '#94a3b8', marginBottom: '30px' }}>Join thousands of students who are managing their deadlines smarter.</p>
        <button 
          onClick={handleGetFree}
          style={{ background: '#0d9488', color: 'white', padding: '16px 40px', borderRadius: '50px', fontSize: '16px', fontWeight: '700', border: 'none', cursor: 'pointer', transition: 'all 0.2s' }}
          onMouseEnter={(e) => { e.currentTarget.style.background = '#0f766e'; e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 10px 25px rgba(13,148,136,0.4)'; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = '#0d9488'; e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}
        >
          Get Started for Free
        </button>
      </section>

    </div>
  );
}