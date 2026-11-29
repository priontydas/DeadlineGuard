import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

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

    // Fake API Call (1.5 seconds delay)
    setTimeout(() => {
      const user = { 
        name: formData.name,
        email: formData.email 
      };
      
      localStorage.setItem('user', JSON.stringify(user));
      toast.success('Account created successfully! 🎉');
      setIsLoading(false);
      
      // Register hole direct Dashboard e pathabe
      navigate('/dashboard');
      window.location.reload(); 
    }, 1500);
  };

  return (
    <div style={{ 
      minHeight: 'calc(100vh - 70px)', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center', 
      background: 'linear-gradient(135deg, #f8fafc 0%, #ede9fe 100%)',
      padding: '40px 20px'
    }}>
      
      <div style={{ 
        background: 'white', 
        padding: '40px', 
        borderRadius: '24px', 
        border: '1px solid #e2e8f0', 
        width: '100%', 
        maxWidth: '420px', 
        boxShadow: '0 20px 40px rgba(124, 58, 237, 0.1)',
        animation: 'fadeIn 0.5s ease-in-out'
      }}>
        
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          <div style={{ fontSize: '40px', marginBottom: '10px' }}>🚀</div>
          <h2 style={{ fontSize: '28px', fontWeight: '800', color: '#0f172a', marginBottom: '8px' }}>Create an Account</h2>
          <p style={{ color: '#64748b', fontSize: '14px' }}>Join thousands of students managing deadlines.</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          {/* Name Field */}
          <div>
            <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#334155', marginBottom: '8px' }}>Full Name</label>
            <div style={{ position: 'relative' }}>
              <span style={{ position: 'absolute', left: '15px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }}>👤</span>
              <input 
                type="text" 
                name="name"
                placeholder="Alex Johnson" 
                value={formData.name} 
                onChange={handleChange}
                style={{ 
                  width: '100%', padding: '14px 15px 14px 45px', border: '1px solid #e2e8f0', 
                  borderRadius: '12px', fontSize: '15px', outline: 'none', background: '#f8fafc', transition: 'border-color 0.2s'
                }} 
                onFocus={(e) => e.target.style.borderColor = '#7c3aed'}
                onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
              />
            </div>
          </div>

          {/* Email Field */}
          <div>
            <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#334155', marginBottom: '8px' }}>Email Address</label>
            <div style={{ position: 'relative' }}>
              <span style={{ position: 'absolute', left: '15px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }}>📧</span>
              <input 
                type="email" 
                name="email"
                placeholder="alex@university.edu" 
                value={formData.email} 
                onChange={handleChange}
                style={{ 
                  width: '100%', padding: '14px 15px 14px 45px', border: '1px solid #e2e8f0', 
                  borderRadius: '12px', fontSize: '15px', outline: 'none', background: '#f8fafc', transition: 'border-color 0.2s'
                }} 
                onFocus={(e) => e.target.style.borderColor = '#7c3aed'}
                onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
              />
            </div>
          </div>

          {/* Password Field */}
          <div>
            <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#334155', marginBottom: '8px' }}>Password</label>
            <div style={{ position: 'relative' }}>
              <span style={{ position: 'absolute', left: '15px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }}>🔒</span>
              <input 
                type={showPassword ? 'text' : 'password'} 
                name="password"
                placeholder="Create a strong password" 
                value={formData.password} 
                onChange={handleChange}
                style={{ 
                  width: '100%', padding: '14px 45px', border: '1px solid #e2e8f0', 
                  borderRadius: '12px', fontSize: '15px', outline: 'none', background: '#f8fafc', transition: 'border-color 0.2s'
                }} 
                onFocus={(e) => e.target.style.borderColor = '#7c3aed'}
                onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
              />
              <button 
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{ position: 'absolute', right: '15px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8', background: 'transparent', border: 'none', cursor: 'pointer', fontSize: '16px' }}
              >
                {showPassword ? '🙈' : '👁️'}
              </button>
            </div>
          </div>

          {/* Terms Checkbox */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <input type="checkbox" required id="terms" style={{ width: '16px', height: '16px', accentColor: '#7c3aed', cursor: 'pointer' }} />
            <label htmlFor="terms" style={{ fontSize: '13px', color: '#475569', cursor: 'pointer' }}>
              I agree to the <Link to="/terms" style={{ color: '#7c3aed', fontWeight: '600' }}>Terms</Link> & <Link to="/privacy" style={{ color: '#7c3aed', fontWeight: '600' }}>Privacy Policy</Link>
            </label>
          </div>

          {/* Submit Button */}
          <button 
            type="submit" 
            disabled={isLoading}
            className="btn-primary" 
            style={{ 
              padding: '15px', fontSize: '16px', marginTop: '10px',
              opacity: isLoading ? 0.7 : 1, cursor: isLoading ? 'not-allowed' : 'pointer',
              display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px'
            }}
          >
            {isLoading ? (
              <>
                <span style={{ width: '18px', height: '18px', border: '2px solid white', borderTop: '2px solid transparent', borderRadius: '50%', animation: 'spin 1s linear infinite', display: 'inline-block' }}></span>
                Creating Account...
              </>
            ) : (
              'Sign Up'
            )}
          </button>
        </form>

        {/* Login Link */}
        <p style={{ textAlign: 'center', fontSize: '14px', color: '#64748b', marginTop: '25px' }}>
          Already have an account? <Link to="/login" style={{ color: '#7c3aed', fontWeight: '700', textDecoration: 'none' }}>Log in</Link>
        </p>

      </div>

      {/* Spinner Animation */}
      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}