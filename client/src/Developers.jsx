import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { FiCode, FiServer, FiDatabase, FiMail, FiLayers, FiArrowRight, FiCpu, FiLock, FiX, FiSend } from 'react-icons/fi';

export default function Developers() {
  const [showContactModal, setShowContactModal] = useState(false);
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });
  const [loading, setLoading] = useState(false);

  const techStack = [
    { name: 'React.js', desc: 'Frontend UI', icon: <FiLayers />, color: '#61dafb', bg: '#e0f2fe' },
    { name: 'Node.js', desc: 'Backend Runtime', icon: <FiServer />, color: '#339933', bg: '#dcfce7' },
    { name: 'MongoDB', desc: 'Cloud Database', icon: <FiDatabase />, color: '#10b981', bg: '#ccfbf1' },
    { name: 'Nodemailer', desc: 'Email Service', icon: <FiMail />, color: '#ef4444', bg: '#fee2e2' },
    { name: 'Express.js', desc: 'API Framework', icon: <FiCpu />, color: '#000000', bg: '#f1f5f9' },
    { name: 'JWT & OTP', desc: 'Authentication', icon: <FiLock />, color: '#f59e0b', bg: '#fef3c7' },
  ];

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('http://localhost:5000/api/auth/contact-support', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(contactForm)
      });
      if (res.ok) {
        toast.success('Message sent! Our developer team will contact you within 24-48 hours. 🚀');
        setShowContactModal(false);
        setContactForm({ name: '', email: '', message: '' });
      } else {
        toast.error('Failed to send message');
      }
    } catch (err) {
      toast.error('Server error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container" style={{ background: '#f8fafc', minHeight: '100vh', padding: '60px 20px' }}>
      
      {/* Hero Section */}
      <div style={{ textAlign: 'center', marginBottom: '60px' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '60px', height: '60px', background: '#f0fdfa', color: '#0d9488', borderRadius: '16px', fontSize: '28px', marginBottom: '20px' }}>
          <FiCode />
        </div>
        <h1 style={{ fontSize: '42px', fontWeight: '800', color: '#0f172a', marginBottom: '15px', letterSpacing: '-1px' }}>Build with DeadlineGuard</h1>
        <p style={{ color: '#64748b', fontSize: '18px', maxWidth: '600px', margin: '0 auto', lineHeight: '1.6' }}>
          Explore the technology behind our platform and learn how you can integrate DeadlineGuard into your academic workflow.
        </p>
      </div>

      {/* Tech Stack Grid */}
      <div style={{ maxWidth: '1000px', margin: '0 auto 60px' }}>
        <h2 style={{ fontSize: '24px', fontWeight: '700', color: '#0f172a', marginBottom: '25px', textAlign: 'center' }}>Our Tech Stack</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' }}>
          {techStack.map((tech, i) => (
            <div key={i} style={{ background: 'white', padding: '25px', borderRadius: '16px', border: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', gap: '15px', transition: 'all 0.2s' }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 10px 20px rgba(0,0,0,0.05)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}
            >
              <div style={{ background: tech.bg, color: tech.color, padding: '12px', borderRadius: '12px', fontSize: '22px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {tech.icon}
              </div>
              <div>
                <h3 style={{ fontSize: '16px', fontWeight: '700', color: '#0f172a', margin: 0 }}>{tech.name}</h3>
                <p style={{ fontSize: '13px', color: '#64748b', margin: 0 }}>{tech.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Integration Ideas + API Access + Support */}
      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '30px' }}>
          
          {/* Integration Ideas */}
          <div style={{ background: 'white', padding: '40px', borderRadius: '24px', border: '1px solid #e2e8f0', boxShadow: '0 10px 30px rgba(0,0,0,0.02)' }}>
            <h2 style={{ fontSize: '24px', fontWeight: '700', color: '#0f172a', marginBottom: '20px' }}>Integration Ideas</h2>
            <p style={{ color: '#64748b', fontSize: '15px', marginBottom: '30px', lineHeight: '1.6' }}>DeadlineGuard is built to be extensible. Here are some ways developers can integrate with our platform:</p>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {[
                { title: 'Google Calendar Sync', desc: 'Automatically push deadlines to your Google Calendar.' },
                { title: 'Slack/Discord Bot', desc: 'Get daily reminders in your study group channels.' },
                { title: 'Browser Extension', desc: 'Clip assignments directly from university portals.' },
                { title: 'Mobile App (React Native)', desc: 'Take your deadlines on the go with a native app.' }
              ].map((item, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '15px' }}>
                  <div style={{ background: '#f0fdfa', color: '#0d9488', padding: '8px', borderRadius: '50%', marginTop: '2px' }}>
                    <FiArrowRight size={16} />
                  </div>
                  <div>
                    <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#0f172a', margin: 0 }}>{item.title}</h3>
                    <p style={{ fontSize: '14px', color: '#64748b', margin: '4px 0 0 0' }}>{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* API Access & Support */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
            
            {/* API Rate Limits */}
            <div style={{ background: 'white', padding: '40px', borderRadius: '24px', border: '1px solid #e2e8f0', boxShadow: '0 10px 30px rgba(0,0,0,0.02)' }}>
              <h2 style={{ fontSize: '24px', fontWeight: '700', color: '#0f172a', marginBottom: '20px' }}>API Access</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px', background: '#f8fafc', borderRadius: '8px' }}>
                  <span style={{ fontSize: '14px', fontWeight: '600', color: '#0f172a' }}>Free Tier</span>
                  <span style={{ fontSize: '13px', color: '#0d9488', fontWeight: '600' }}>100 req/hour</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px', background: '#f0fdfa', borderRadius: '8px', border: '1px solid #ccfbf1' }}>
                  <span style={{ fontSize: '14px', fontWeight: '600', color: '#0f172a' }}>Pro Tier</span>
                  <span style={{ fontSize: '13px', color: '#0d9488', fontWeight: '600' }}>1000 req/hour</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px', background: '#f8fafc', borderRadius: '8px' }}>
                  <span style={{ fontSize: '14px', fontWeight: '600', color: '#0f172a' }}>Teams Tier</span>
                  <span style={{ fontSize: '13px', color: '#0d9488', fontWeight: '600' }}>Unlimited</span>
                </div>
              </div>
            </div>

            {/* Developer Support (Click to open Modal) */}
            <div style={{ background: '#0f172a', padding: '40px', borderRadius: '24px', textAlign: 'center', color: 'white' }}>
              <h2 style={{ fontSize: '24px', fontWeight: '700', marginBottom: '15px' }}>Need Help?</h2>
              <p style={{ fontSize: '15px', color: '#94a3b8', marginBottom: '25px', lineHeight: '1.6' }}>
                Our developer support team is here to help you integrate DeadlineGuard.
              </p>
              <button 
                onClick={() => setShowContactModal(true)}
                style={{ background: '#0d9488', color: 'white', padding: '12px 24px', borderRadius: '8px', border: 'none', fontWeight: '600', cursor: 'pointer', fontSize: '14px', transition: 'all 0.2s' }}
                onMouseEnter={(e) => e.currentTarget.style.background = '#0f766e'}
                onMouseLeave={(e) => e.currentTarget.style.background = '#0d9488'}
              >
                Contact Developer Support
              </button>
              <p style={{ fontSize: '13px', color: '#64748b', marginTop: '15px' }}>Response time: 24-48 hours</p>
            </div>

          </div>
        </div>
      </div>

      {/* Contact Developer Support Modal */}
      {showContactModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(15, 23, 42, 0.7)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 9999, padding: '20px' }}>
          <div style={{ background: 'white', padding: '35px', borderRadius: '16px', width: '100%', maxWidth: '450px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h2 style={{ fontSize: '22px', fontWeight: '700', color: '#0f172a' }}>Developer Support</h2>
              <button onClick={() => setShowContactModal(false)} style={{ background: 'transparent', border: 'none', cursor: 'pointer', fontSize: '24px', color: '#94a3b8' }}><FiX /></button>
            </div>
            <p style={{ fontSize: '14px', color: '#64748b', marginBottom: '20px' }}>Fill out the form below and our team will get back to you.</p>
            
            <form onSubmit={handleContactSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              <div>
                <label style={{ fontSize: '13px', fontWeight: '600', color: '#475569', marginBottom: '5px', display: 'block' }}>Your Name</label>
                <input type="text" required placeholder="John Doe" value={contactForm.name} onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })} style={{ width: '100%', padding: '12px', border: '1px solid #e2e8f0', borderRadius: '8px', outline: 'none' }} />
              </div>
              <div>
                <label style={{ fontSize: '13px', fontWeight: '600', color: '#475569', marginBottom: '5px', display: 'block' }}>Email Address</label>
                <input type="email" required placeholder="john@university.edu" value={contactForm.email} onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })} style={{ width: '100%', padding: '12px', border: '1px solid #e2e8f0', borderRadius: '8px', outline: 'none' }} />
              </div>
              <div>
                <label style={{ fontSize: '13px', fontWeight: '600', color: '#475569', marginBottom: '5px', display: 'block' }}>Message</label>
                <textarea required rows="3" placeholder="Describe your issue or question..." value={contactForm.message} onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })} style={{ width: '100%', padding: '12px', border: '1px solid #e2e8f0', borderRadius: '8px', outline: 'none', resize: 'vertical' }}></textarea>
              </div>
              <button type="submit" disabled={loading} style={{ padding: '14px', borderRadius: '8px', marginTop: '10px', background: '#0d9488', color: 'white', border: 'none', fontWeight: '600', cursor: loading ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', transition: 'all 0.2s', opacity: loading ? 0.7 : 1 }}>
                <FiSend /> {loading ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}