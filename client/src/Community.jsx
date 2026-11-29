import React from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

export default function Community() {
  const navigate = useNavigate();

  return (
    <div className="page-container">
      <h1 className="page-title">Join Our Community 🌍</h1>
      <p className="page-subtitle">Connect with thousands of students worldwide, share notes, and collaborate.</p>
      <img src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" alt="Community" style={{ width: '100%', borderRadius: '16px', marginBottom: '30px', maxHeight: '400px', objectFit: 'cover' }} />
      
      <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
        <button onClick={() => toast.success('Opening Discord...')} className="btn-primary" style={{ padding: '12px 24px' }}>Join Discord</button>
        <button onClick={() => navigate('/forum')} style={{ background: 'white', color: '#1e293b', padding: '12px 24px', border: '1px solid #e2e8f0', borderRadius: '8px', fontWeight: '600', cursor: 'pointer', transition: '0.2s' }}>Visit Forum</button>
      </div>
    </div>
  );
}