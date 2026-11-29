import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { FaDiscord } from 'react-icons/fa';
import { FiMail, FiSend } from 'react-icons/fi';

export default function HelpCenter() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  // 👇 Ekhane Apnar Permanent Discord Link Bosan 👇
  const DISCORD_INVITE_LINK = "https://discord.gg/5KFxeWAFTx";

  const handleDiscordClick = () => {
    if (DISCORD_INVITE_LINK.includes("YOUR_PERMANENT_CODE")) {
      toast.error("Admin: Please update your Discord invite link!");
      return;
    }
    window.open(DISCORD_INVITE_LINK, "_blank", "noopener,noreferrer");
    toast.success("Opening Discord... 🚀");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success('Message sent! Our team will reply within 24 hours.');
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <div className="page-container">
      <h1 className="page-title">Help Center 🆘</h1>
      <p className="page-subtitle">Need help? We are here for you. Reach out to our support team.</p>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px', marginTop: '40px' }}>
        
        {/* Contact Form */}
        <div style={{ background: 'white', padding: '30px', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
          <h3 style={{ fontSize: '20px', fontWeight: '700', marginBottom: '20px', color: '#0f172a' }}>Send us a message</h3>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <div style={{ position: 'relative' }}>
              <input required type="text" placeholder="Your Name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} style={{ width: '100%', padding: '12px 12px 12px 40px', border: '1px solid #e2e8f0', borderRadius: '8px', outline: 'none' }} />
            </div>
            <div style={{ position: 'relative' }}>
              <FiMail style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
              <input required type="email" placeholder="Your Email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} style={{ width: '100%', padding: '12px 12px 12px 40px', border: '1px solid #e2e8f0', borderRadius: '8px', outline: 'none' }} />
            </div>
            <textarea required placeholder="How can we help?" rows="4" value={form.message} onChange={e => setForm({...form, message: e.target.value})} style={{ padding: '12px', border: '1px solid #e2e8f0', borderRadius: '8px', resize: 'vertical', outline: 'none' }}></textarea>
            <button type="submit" className="btn-primary" style={{ padding: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
              <FiSend /> Send Message
            </button>
          </form>
        </div>

        {/* Discord & Socials */}
        <div style={{ background: 'white', padding: '30px', borderRadius: '16px', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column' }}>
          <h3 style={{ fontSize: '20px', fontWeight: '700', marginBottom: '20px', color: '#0f172a' }}>Join our Community</h3>
          <p style={{ color: '#64748b', marginBottom: '20px', fontSize: '14px', lineHeight: '1.6' }}>Get real-time help from our team and other students directly on Discord. Join our server to ask questions, share tips, and stay updated!</p>
          
          {/* Discord Button */}
          <button 
            onClick={handleDiscordClick}
            style={{ 
              display: 'flex', alignItems: 'center', gap: '10px', background: '#5865F2', color: 'white', 
              padding: '15px', borderRadius: '12px', fontWeight: '600', 
              justifyContent: 'center', marginBottom: '15px', transition: 'all 0.2s', border: 'none', cursor: 'pointer', width: '100%'
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = '#4752C4'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = '#5865F2'; e.currentTarget.style.transform = 'translateY(0)'; }}
          >
            <FaDiscord size={24} /> Join Discord Server
          </button>
          
          <p style={{ fontSize: '13px', color: '#94a3b8', textAlign: 'center', marginTop: 'auto' }}>
            Avg. response time: 2 hours
          </p>
        </div>
      </div>
    </div>
  );
}