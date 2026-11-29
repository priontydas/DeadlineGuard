import React from 'react';
import { Link } from 'react-router-dom';
import { FiShield, FiLock, FiDatabase, FiEye } from 'react-icons/fi';

export default function PrivacyPolicy() {
  const sections = [
    { id: 'info', title: '1. Information We Collect', icon: <FiDatabase />, content: 'We collect your name, email, and academic data to personalize your experience. We do not sell your data to third parties. Our platform only stores what is necessary to provide you with a seamless assignment tracking experience.' },
    { id: 'use', title: '2. How We Use Your Data', icon: <FiEye />, content: 'Your data is used to send reminders, track progress, and improve our platform. All data is stored securely using MongoDB Atlas. We use your email exclusively for OTP authentication and deadline notifications.' },
    { id: 'security', title: '3. Data Security', icon: <FiLock />, content: 'We use SSL encryption and secure servers to protect your information. However, no method of transmission over the internet is 100% secure. We continuously monitor our systems for vulnerabilities.' },
    { id: 'cookies', title: '4. Cookies & Tracking', icon: <FiShield />, content: 'We use cookies to keep you logged in and remember your preferences (like Dark Mode). You can disable cookies in your browser settings, though some features may not function properly.' },
  ];

  return (
    <div style={{ background: '#f8fafc', minHeight: '100vh', padding: '60px 20px' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'grid', gridTemplateColumns: '250px 1fr', gap: '40px' }}>
        
        {/* Left Sidebar Navigation */}
        <div style={{ position: 'sticky', top: '100px', height: 'fit-content' }}>
          <h3 style={{ fontSize: '14px', fontWeight: '700', color: '#64748b', textTransform: 'uppercase', marginBottom: '20px', letterSpacing: '1px' }}>On this page</h3>
          <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {sections.map((sec) => (
              <li key={sec.id}>
                <a href={`#${sec.id}`} style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#475569', textDecoration: 'none', fontSize: '14px', fontWeight: '500', padding: '8px 12px', borderRadius: '8px', transition: 'all 0.2s' }}
                  onMouseEnter={(e) => { e.currentTarget.style.background = '#f1f5f9'; e.currentTarget.style.color = '#0d9488'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#475569'; }}
                >
                  {sec.icon} {sec.title}
                </a>
              </li>
            ))}
          </ul>
          <div style={{ marginTop: '30px', padding: '20px', background: '#f0fdfa', borderRadius: '12px', border: '1px solid #ccfbf1' }}>
            <p style={{ fontSize: '13px', color: '#0f766e', fontWeight: '600', marginBottom: '5px' }}>Questions?</p>
            <p style={{ fontSize: '12px', color: '#64748b', marginBottom: '10px' }}>Contact our privacy team</p>
            <a href="mailto:privacy@deadlineguard.com" style={{ fontSize: '13px', color: '#0d9488', fontWeight: '600' }}>privacy@deadlineguard.com</a>
          </div>
        </div>

        {/* Right Content Area */}
        <div style={{ background: 'white', padding: '50px', borderRadius: '24px', border: '1px solid #e2e8f0', boxShadow: '0 10px 30px rgba(0,0,0,0.02)' }}>
          <h1 style={{ fontSize: '42px', fontWeight: '800', color: '#0f172a', marginBottom: '10px', letterSpacing: '-1px' }}>Privacy Policy</h1>
          <p style={{ color: '#94a3b8', fontSize: '14px', marginBottom: '40px' }}>Last updated: January 2025</p>
          
          <p style={{ color: '#475569', fontSize: '16px', lineHeight: '1.8', marginBottom: '40px' }}>
            At DeadlineGuard, we take your privacy seriously. This policy outlines how we collect, use, and protect your personal information when you use our academic tracker.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
            {sections.map((sec) => (
              <div key={sec.id} id={sec.id}>
                <h2 style={{ fontSize: '22px', fontWeight: '700', color: '#0f172a', marginBottom: '15px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span style={{ color: '#0d9488' }}>{sec.icon}</span> {sec.title}
                </h2>
                <p style={{ color: '#475569', fontSize: '15px', lineHeight: '1.8' }}>{sec.content}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}