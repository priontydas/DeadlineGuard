import React from 'react';
import { FiCheckCircle, FiAlertTriangle, FiUser, FiEdit } from 'react-icons/fi';

export default function TermsOfService() {
  const sections = [
    { id: 'accept', title: '1. Acceptance of Terms', icon: <FiCheckCircle />, content: 'By creating an account, you agree to provide accurate information and use the platform responsibly. You are responsible for maintaining the confidentiality of your login credentials.' },
    { id: 'use', title: '2. Use of Service', icon: <FiUser />, content: 'DeadlineGuard is for personal, non-commercial academic use. You may not use the service to distribute spam, malware, or any illegal content. Automated data scraping is strictly prohibited.' },
    { id: 'mods', title: '3. Modifications', icon: <FiEdit />, content: 'We reserve the right to modify or discontinue the service at any time without notice. We will notify users of any major changes via email or in-app notifications.' },
    { id: 'liability', title: '4. Limitation of Liability', icon: <FiAlertTriangle />, content: 'We are not liable for any loss of data or academic consequences resulting from the use of our platform. Always keep a backup of your important assignments.' },
  ];

  return (
    <div style={{ background: '#f8fafc', minHeight: '100vh', padding: '60px 20px' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'grid', gridTemplateColumns: '250px 1fr', gap: '40px' }}>
        
        {/* Left Sidebar */}
        <div style={{ position: 'sticky', top: '100px', height: 'fit-content' }}>
          <h3 style={{ fontSize: '14px', fontWeight: '700', color: '#64748b', textTransform: 'uppercase', marginBottom: '20px', letterSpacing: '1px' }}>Quick Links</h3>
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
          <div style={{ marginTop: '30px', padding: '20px', background: '#fffbeb', borderRadius: '12px', border: '1px solid #fef3c7' }}>
            <p style={{ fontSize: '13px', color: '#b45309', fontWeight: '600', marginBottom: '5px' }}>Legal Inquiries?</p>
            <p style={{ fontSize: '12px', color: '#64748b', marginBottom: '10px' }}>Reach out to our legal team</p>
            <a href="mailto:legal@deadlineguard.com" style={{ fontSize: '13px', color: '#d97706', fontWeight: '600' }}>legal@deadlineguard.com</a>
          </div>
        </div>

        {/* Right Content */}
        <div style={{ background: 'white', padding: '50px', borderRadius: '24px', border: '1px solid #e2e8f0', boxShadow: '0 10px 30px rgba(0,0,0,0.02)' }}>
          <h1 style={{ fontSize: '42px', fontWeight: '800', color: '#0f172a', marginBottom: '10px', letterSpacing: '-1px' }}>Terms of Service</h1>
          <p style={{ color: '#94a3b8', fontSize: '14px', marginBottom: '40px' }}>Last updated: January 2025</p>
          
          <p style={{ color: '#475569', fontSize: '16px', lineHeight: '1.8', marginBottom: '40px' }}>
            Welcome to DeadlineGuard. By accessing or using our services, you agree to be bound by these terms. Please read them carefully.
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