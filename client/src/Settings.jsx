import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { FiUser, FiTrash2, FiAlertTriangle } from 'react-icons/fi';

export default function Settings() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user')) || { name: 'Student', email: 'student@univ.edu' };
  const [name, setName] = useState(user.name);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    localStorage.setItem('user', JSON.stringify({ ...user, name }));
    toast.success('Profile updated successfully!');
    setTimeout(() => window.location.reload(), 1000);
  };

  const handleDeleteAccount = async () => {
    setIsDeleting(true);
    const token = localStorage.getItem('token');

    try {
      const response = await fetch('http://localhost:5000/api/auth/delete-account', {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        toast.success('Account deleted permanently. Goodbye! 👋');
        setTimeout(() => navigate('/'), 1000);
      } else {
        const data = await response.json();
        toast.error(data.message || 'Failed to delete account');
        setIsDeleting(false);
      }
    } catch (err) {
      console.error(err);
      toast.error('Server error. Could not delete account.');
      setIsDeleting(false);
    }
  };

  return (
    <div style={{ color: '#1e293b', maxWidth: '700px', margin: '0 auto', padding: '40px 20px' }}>
      <h1 style={{ fontSize: '28px', fontWeight: '700', color: '#0f172a', marginBottom: '8px' }}>Settings ⚙️</h1>
      <p style={{ color: '#64748b', marginBottom: '30px' }}>Manage your account settings and preferences.</p>
      
      <div style={{ background: 'white', padding: '30px', borderRadius: '16px', border: '1px solid #e2e8f0', marginBottom: '20px' }}>
        <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <FiUser style={{ color: '#0d9488' }} /> Profile Information
        </h3>
        <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <div>
            <label style={{ fontSize: '13px', fontWeight: '600', color: '#475569', marginBottom: '5px', display: 'block' }}>Full Name</label>
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} required style={{ width: '100%', padding: '12px', border: '1px solid #e2e8f0', borderRadius: '8px', outline: 'none', fontSize: '14px' }} />
          </div>
          <div>
            <label style={{ fontSize: '13px', fontWeight: '600', color: '#475569', marginBottom: '5px', display: 'block' }}>Email (Cannot be changed)</label>
            <input type="email" disabled value={user.email} style={{ width: '100%', padding: '12px', border: '1px solid #e2e8f0', borderRadius: '8px', marginTop: '5px', background: '#f8fafc', color: '#94a3b8', fontSize: '14px' }} />
          </div>
          <button type="submit" className="btn-primary" style={{ padding: '12px 24px', alignSelf: 'flex-start', marginTop: '10px' }}>Save Changes</button>
        </form>
      </div>

      <div style={{ background: 'white', padding: '30px', borderRadius: '16px', border: '1px solid #fee2e2', borderLeft: '4px solid #ef4444' }}>
        <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '10px', color: '#ef4444', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <FiAlertTriangle /> Danger Zone
        </h3>
        <p style={{ fontSize: '14px', color: '#64748b', marginBottom: '20px', lineHeight: '1.6' }}>
          Once you delete your account, there is no going back. All your assignments, courses, and data will be permanently removed from our database.
        </p>
        <button onClick={() => setShowDeleteModal(true)} style={{ background: '#ef4444', color: 'white', padding: '12px 24px', borderRadius: '8px', border: 'none', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <FiTrash2 /> Delete Account
        </button>
      </div>

      {showDeleteModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(15, 23, 42, 0.7)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 9999, padding: '20px' }}>
          <div style={{ background: 'white', padding: '35px', borderRadius: '16px', width: '100%', maxWidth: '420px', textAlign: 'center' }}>
            <div style={{ fontSize: '50px', marginBottom: '15px' }}>⚠️</div>
            <h2 style={{ fontSize: '22px', fontWeight: '700', color: '#0f172a', marginBottom: '10px' }}>Delete Account?</h2>
            <p style={{ color: '#64748b', fontSize: '14px', marginBottom: '25px', lineHeight: '1.6' }}>This action is <strong>permanent</strong>. All your data will be permanently deleted from the database. Are you sure?</p>
            <div style={{ display: 'flex', gap: '10px' }}>
              <button onClick={() => setShowDeleteModal(false)} disabled={isDeleting} style={{ flex: 1, padding: '12px', background: '#f1f5f9', color: '#475569', border: 'none', borderRadius: '8px', fontWeight: '600', cursor: 'pointer' }}>Cancel</button>
              <button onClick={handleDeleteAccount} disabled={isDeleting} style={{ flex: 1, padding: '12px', background: '#ef4444', color: 'white', border: 'none', borderRadius: '8px', fontWeight: '600', cursor: isDeleting ? 'not-allowed' : 'pointer', opacity: isDeleting ? 0.7 : 1 }}>
                {isDeleting ? 'Deleting...' : 'Yes, Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}