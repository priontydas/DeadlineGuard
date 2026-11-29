import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import axios from 'axios';
import { FiMail, FiLock, FiUser, FiRefreshCw } from 'react-icons/fi';

export default function Login() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({ name: '', email: '', otp: '' });
  const [isLoading, setIsLoading] = useState(false);
  const [timer, setTimer] = useState(30);
  const [canResend, setCanResend] = useState(false);

  useEffect(() => {
    let interval = null;
    if (step === 2 && timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => {
          if (prev <= 1) {
            setCanResend(true);
            clearInterval(interval);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [step, timer]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const sendOtpApi = async () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) return toast.error('Please enter a valid email');

    setIsLoading(true);
    try {
      await axios.post('http://localhost:5000/api/auth/send-otp', { email: formData.email });
      toast.success('OTP sent to your email! 📧');
      setStep(2);
      setTimer(30);
      setCanResend(false);
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to send OTP');
    }
    setIsLoading(false);
  };

  const handleSendOtp = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return toast.error('Please fill all fields');
    await sendOtpApi();
  };

  const handleResendOtp = async () => {
    if (!canResend) return;
    await sendOtpApi();
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    if (formData.otp.length !== 6) return toast.error('OTP must be 6 digits');

    setIsLoading(true);
    try {
      const res = await axios.post('http://localhost:5000/api/auth/verify-otp', {
        email: formData.email,
        otp: formData.otp,
      });
      localStorage.setItem('user', JSON.stringify({ name: formData.name || res.data.name, email: res.data.email }));
      toast.success('Login successful! 🎉');
      window.location.href = '/dashboard';
    } catch (err) {
      toast.error(err.response?.data?.error || 'Invalid OTP');
    }
    setIsLoading(false);
  };

  return (
    <div style={{ minHeight: 'calc(100vh - 70px)', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, #f8fafc 0%, #ccfbf1 100%)', padding: '20px' }}>
      <div style={{ background: 'white', padding: '40px', borderRadius: '24px', border: '1px solid #e2e8f0', width: '100%', maxWidth: '420px', boxShadow: '0 20px 40px rgba(13, 148, 136, 0.1)' }}>
        
        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          <h2 style={{ fontSize: '28px', fontWeight: '800', color: '#0f172a', marginBottom: '8px' }}>
            {step === 1 ? 'Login' : 'Verify OTP'}
          </h2>
          <p style={{ color: '#64748b', fontSize: '14px' }}>
            {step === 1 ? 'Enter your details to receive a 6-digit OTP' : `OTP sent to ${formData.email}`}
          </p>
        </div>

        {step === 1 && (
          <form onSubmit={handleSendOtp} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#334155', marginBottom: '8px' }}>Full Name</label>
              <div style={{ position: 'relative' }}>
                <FiUser style={{ position: 'absolute', left: '15px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8', fontSize: '18px' }} />
                <input type="text" name="name" placeholder="Priyonto Das" value={formData.name} onChange={handleChange}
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

            <button type="submit" disabled={isLoading} style={{ padding: '15px', fontSize: '16px', borderRadius: '50px', width: '100%', background: '#0d9488', color: 'white', fontWeight: '600', border: 'none', cursor: isLoading ? 'not-allowed' : 'pointer', opacity: isLoading ? 0.7 : 1 }}>
              {isLoading ? 'Sending OTP...' : 'Send OTP'}
            </button>
          </form>
        )}

        {step === 2 && (
          <form onSubmit={handleVerifyOtp} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#334155', marginBottom: '8px' }}>Enter 6-Digit OTP</label>
              <div style={{ position: 'relative' }}>
                <FiLock style={{ position: 'absolute', left: '15px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8', fontSize: '18px' }} />
                <input type="text" name="otp" placeholder="123456" maxLength="6" value={formData.otp} onChange={handleChange}
                  style={{ width: '100%', padding: '14px 15px 14px 45px', border: '1px solid #e2e8f0', borderRadius: '12px', fontSize: '20px', letterSpacing: '8px', outline: 'none', background: '#f8fafc', textAlign: 'center' }} />
              </div>
            </div>

            <button type="submit" disabled={isLoading} style={{ padding: '15px', fontSize: '16px', borderRadius: '50px', width: '100%', background: '#0d9488', color: 'white', fontWeight: '600', border: 'none', cursor: isLoading ? 'not-allowed' : 'pointer', opacity: isLoading ? 0.7 : 1 }}>
              {isLoading ? 'Verifying...' : 'Verify & Login'}
            </button>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <button type="button" onClick={() => setStep(1)} style={{ color: '#64748b', fontSize: '14px', background: 'transparent', border: 'none', cursor: 'pointer' }}>
                ← Change Email
              </button>
              
              <button 
                type="button" 
                onClick={handleResendOtp} 
                disabled={!canResend || isLoading}
                style={{ 
                  color: canResend ? '#0d9488' : '#94a3b8', 
                  fontSize: '14px', 
                  background: 'transparent', 
                  border: 'none', 
                  cursor: canResend ? 'pointer' : 'not-allowed', 
                  fontWeight: '600',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '5px'
                }}
              >
                <FiRefreshCw /> {canResend ? 'Resend OTP' : `Resend in ${timer}s`}
              </button>
            </div>
          </form>
        )}

        <p style={{ textAlign: 'center', fontSize: '14px', color: '#64748b', marginTop: '25px' }}>
          Don't have an account? <Link to="/register" style={{ color: '#0d9488', fontWeight: '700' }}>Sign up for free</Link>
        </p>
      </div>
    </div>
  );
}