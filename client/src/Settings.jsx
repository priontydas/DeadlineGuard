import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { FiUser, FiAlertCircle } from 'react-icons/fi';

export default function Settings() {
  const user = JSON.parse(localStorage.getItem('user')) || { name: 'Alex', email: 'alex@univ.edu' };
  const [name, setName] = useState(user.name);

  const handleSave = (e) => {
    e.preventDefault();
    localStorage.setItem('user', JSON.stringify({ ...user, name }));
    toast.success('Profile updated successfully!');
    window.location.reload();
  };

  const handleDeleteAccount = () => {
    const confirmDelete = window.confirm("Are you sure you want to delete your account? This action cannot be undone.");
    if (confirmDelete) {
      localStorage.removeItem('user');
      localStorage.removeItem('isGuest');
      toast.success('Account deleted successfully. Goodbye! 👋');
      setTimeout(() => { window.location.href = '/'; }, 1000);
    }
  };

  return (
    <div style={{ color: '#1e293b', maxWidth: '700px' }}>
      <h1 style={{ fontSize: '28px', fontWeight: '700', color: '#0f172a', marginBottom: '8px' }}>Settings ⚙️</h1>
      <p style={{ color: '#64748b', marginBottom: '30px' }}>Manage your account settings and preferences.</p>
      
      <div style={{ background: 'white', padding: '30px', borderRadius: '16px', border: '1px solid #e2e8f0', marginBottom: '20px' }}>
        <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <FiUser style={{ color: '#0d9488' }} /> Profile Information
        </h3>
        <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <div>
            <label style={{ fontSize: '13px', fontWeight: '600', color: '#475569', marginBottom: '5px', display: 'block' }}>Full Name</label>
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} style={{ width: '100%', padding: '12px', border: '1px solid #e2e8f0', borderRadius: '8px', outline: 'none', fontSize: '14px' }} />
          </div>
          <div>
            <label style={{ fontSize: '13px', fontWeight: '600', color: '#475569', marginBottom: '5px', display: 'block' }}>Email (Cannot be changed)</label>
            <input type="email" disabled value={user.email} style={{ width: '100%', padding: '12px', border: '1px solid #e2e8f0', borderRadius: '8px', background: '#f8fafc', color: '#94a3b8', fontSize: '14px' }} />
          </div>
          <button type="submit" className="btn-primary" style={{ padding: '12px 24px', alignSelf: 'flex-start', marginTop: '10px' }}>Save Changes</button>
        </form>
      </div>

      <div style={{ background: 'white', padding: '20px', borderRadius: '16px', border: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '15px' }}>
        <div>
          <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#0f172a', marginBottom: '5px', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <FiAlertCircle style={{ color: '#f59e0b' }} /> Important Note
          </h3>
          <p style={{ fontSize: '13px', color: '#64748b' }}>This action will permanently delete your account and all data.</p>
        </div>
        <button onClick={handleDeleteAccount} style={{ background: 'transparent', color: '#ef4444', padding: '10px 20px', borderRadius: '8px', border: '1px solid #ef4444', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', transition: 'all 0.2s' }}
          onMouseEnter={(e) => { e.currentTarget.style.background = '#fee2e2'; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; }}
        >
          Delete Account
        </button>
      </div>
    </div>
  );
}