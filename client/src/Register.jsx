import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { FiUser, FiMail, FiLock, FiEye, FiEyeOff } from 'react-icons/fi';

export default function Register() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.password) {
      return toast.error('Please fill in all fields!');
    }

    setIsLoading(true);

    setTimeout(() => {
      const user = { name: formData.name, email: formData.email };
      localStorage.setItem('user', JSON.stringify(user));
      toast.success('Account created successfully! 🎉');
      setIsLoading(false);
      window.location.href = '/dashboard';
    }, 1500);
  };

  return (
    <div style={{ minHeight: 'calc(100vh - 70px)', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, #f8fafc 0%, #ccfbf1 100%)', padding: '40px 20px' }}>
      <div style={{ background: 'white', padding: '40px', borderRadius: '24px', border: '1px solid #e2e8f0', width: '100%', maxWidth: '420px', boxShadow: '0 20px 40px rgba(13, 148, 136, 0.1)' }}>
        
        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          <h2 style={{ fontSize: '28px', fontWeight: '800', color: '#0f172a', marginBottom: '8px' }}>Create an Account</h2>
          <p style={{ color: '#64748b', fontSize: '14px' }}>Join thousands of students managing deadlines.</p>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#334155', marginBottom: '8px' }}>Full Name</label>
            <div style={{ position: 'relative' }}>
              <FiUser style={{ position: 'absolute', left: '15px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8', fontSize: '18px' }} />
              <input type="text" name="name" placeholder="Alex Johnson" value={formData.name} onChange={handleChange}
                style={{ width: '100%', padding: '14px 15px 14px 45px', border: '1px solid #e2e8f0', borderRadius: '12px', fontSize: '15px', outline: 'none', background: '#f8fafc' }} />
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#334155', marginBottom: '8px' }}>Email Address</label>
            <div style={{ position: 'relative' }}>
              <FiMail style={{ position: 'absolute', left: '15px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8', fontSize: '18px' }} />
              <input type="email" name="email" placeholder="alex@university.edu" value={formData.email} onChange={handleChange}
                style={{ width: '100%', padding: '14px 15px 14px 45px', border: '1px solid #e2e8f0', borderRadius: '12px', fontSize: '15px', outline: 'none', background: '#f8fafc' }} />
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#334155', marginBottom: '8px' }}>Password</label>
            <div style={{ position: 'relative' }}>
              <FiLock style={{ position: 'absolute', left: '15px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8', fontSize: '18px' }} />
              <input type={showPassword ? 'text' : 'password'} name="password" placeholder="Create a strong password" value={formData.password} onChange={handleChange}
                style={{ width: '100%', padding: '14px 45px', border: '1px solid #e2e8f0', borderRadius: '12px', fontSize: '15px', outline: 'none', background: '#f8fafc' }} />
              <button type="button" onClick={() => setShowPassword(!showPassword)}
                style={{ position: 'absolute', right: '15px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8', background: 'transparent', border: 'none', cursor: 'pointer', fontSize: '18px' }}>
                {showPassword ? <FiEyeOff /> : <FiEye />}
              </button>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <input type="checkbox" required id="terms" style={{ width: '16px', height: '16px', accentColor: '#0d9488', cursor: 'pointer' }} />
            <label htmlFor="terms" style={{ fontSize: '13px', color: '#475569', cursor: 'pointer' }}>
              I agree to the <Link to="/terms" style={{ color: '#0d9488', fontWeight: '600' }}>Terms</Link> & <Link to="/privacy" style={{ color: '#0d9488', fontWeight: '600' }}>Privacy Policy</Link>
            </label>
          </div>

          <button type="submit" disabled={isLoading} style={{ padding: '15px', fontSize: '16px', borderRadius: '50px', border: 'none', background: '#0d9488', color: 'white', fontWeight: '600', cursor: isLoading ? 'not-allowed' : 'pointer', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px', opacity: isLoading ? 0.7 : 1, transition: 'all 0.2s' }}>
            {isLoading ? 'Creating Account...' : 'Sign Up'}
          </button>
        </form>

        <p style={{ textAlign: 'center', fontSize: '14px', color: '#64748b', marginTop: '25px' }}>
          Already have an account? <Link to="/login" style={{ color: '#0d9488', fontWeight: '700', textDecoration: 'none' }}>Log In</Link>
        </p>
      </div>
    </div>
  );
}