import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { FiCreditCard, FiX } from 'react-icons/fi';

export default function PricingPage() {
  const navigate = useNavigate();
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [showContactModal, setShowContactModal] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState('');
  const [paymentData, setPaymentData] = useState({ method: 'bank', accountNumber: '', cardNumber: '', expiry: '', cvv: '' });
  const [contactData, setContactData] = useState({ name: '', email: '', message: '' });

  const handleFreePlan = () => {
    toast.success('Free plan selected! Redirecting to registration...');
    setTimeout(() => navigate('/register'), 1000);
  };

  const handleProPlan = () => {
    setSelectedPlan('Pro');
    setShowPaymentModal(true);
  };

  const handleTeamsPlan = () => {
    setShowContactModal(true);
  };

  const handlePaymentSubmit = (e) => {
    e.preventDefault();
    
    if (paymentData.method === 'bank') {
      if (!paymentData.accountNumber.trim()) {
        return toast.error('Please enter your bank account number');
      }
    } else if (paymentData.method === 'card') {
      if (!paymentData.cardNumber.trim() || !paymentData.expiry.trim() || !paymentData.cvv.trim()) {
        return toast.error('Please fill all card details');
      }
      if (paymentData.cardNumber.replace(/\s/g, '').length !== 16) {
        return toast.error('Card number must be 16 digits');
      }
      if (paymentData.cvv.length !== 3) {
        return toast.error('CVV must be 3 digits');
      }
    }

    toast.success(`Payment successful for ${selectedPlan} plan! 🎉`);
    setShowPaymentModal(false);
    localStorage.setItem('isPremium', 'true');
    setTimeout(() => navigate('/dashboard'), 1000);
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    if (!contactData.name.trim() || !contactData.email.trim() || !contactData.message.trim()) {
      return toast.error('Please fill all fields');
    }
    toast.success('Message sent! Our sales team will contact you within 24 hours. 📧');
    setShowContactModal(false);
    setContactData({ name: '', email: '', message: '' });
  };

  return (
    <div className="page-container" style={{ textAlign: 'center', padding: '40px 20px' }}>
      <h1 className="page-title" style={{ fontSize: '36px', fontWeight: 'bold', marginBottom: '10px' }}>Simple, Transparent Pricing</h1>
      <p className="page-subtitle" style={{ color: '#64748b', marginBottom: '40px' }}>Choose the plan that fits your academic needs.</p>
      
      <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', flexWrap: 'wrap' }}>
        
        {/* Free Plan */}
        <div style={{ background: 'white', padding: '40px 30px', borderRadius: '16px', border: '1px solid #e2e8f0', width: '320px', display: 'flex', flexDirection: 'column' }}>
          <h2 style={{ fontSize: '24px', fontWeight: '700' }}>Free</h2>
          <p style={{ fontSize: '40px', fontWeight: '800', color: '#0d9488', margin: '20px 0' }}>$0</p>
          <ul style={{ textAlign: 'left', color: '#64748b', fontSize: '14px', marginBottom: '20px', paddingLeft: '20px', flex: 1, lineHeight: '2' }}>
            <li>Basic assignment tracking</li>
            <li>Up to 3 courses</li>
            <li>Community support</li>
          </ul>
          <button onClick={handleFreePlan} className="btn-primary" style={{ padding: '12px', borderRadius: '50px' }}>Get Started Free</button>
        </div>
        
        {/* Pro Plan */}
        <div style={{ background: '#0d9488', color: 'white', padding: '40px 30px', borderRadius: '16px', width: '320px', display: 'flex', flexDirection: 'column', transform: 'scale(1.05)', boxShadow: '0 10px 30px rgba(13, 148, 136, 0.3)' }}>
          <h2 style={{ fontSize: '24px', fontWeight: '700' }}>Pro</h2>
          <p style={{ fontSize: '40px', fontWeight: '800', margin: '20px 0' }}>$5<span style={{ fontSize: '16px', fontWeight: '400' }}>/mo</span></p>
          <ul style={{ textAlign: 'left', fontSize: '14px', marginBottom: '20px', paddingLeft: '20px', flex: 1, opacity: 0.9, lineHeight: '2' }}>
            <li>Unlimited courses & tasks</li>
            <li>Automated email reminders</li>
            <li>Advanced analytics</li>
          </ul>
          <button onClick={handleProPlan} style={{ background: 'white', color: '#0d9488', padding: '12px', borderRadius: '50px', fontWeight: '700', cursor: 'pointer', border: 'none' }}>Upgrade Now</button>
        </div>

        {/* Teams Plan */}
        <div style={{ background: 'white', padding: '40px 30px', borderRadius: '16px', border: '1px solid #e2e8f0', width: '320px', display: 'flex', flexDirection: 'column' }}>
          <h2 style={{ fontSize: '24px', fontWeight: '700' }}>Teams</h2>
          <p style={{ fontSize: '40px', fontWeight: '800', color: '#0d9488', margin: '20px 0' }}>$20<span style={{ fontSize: '16px', fontWeight: '400' }}>/mo</span></p>
          <ul style={{ textAlign: 'left', color: '#64748b', fontSize: '14px', marginBottom: '20px', paddingLeft: '20px', flex: 1, lineHeight: '2' }}>
            <li>Everything in Pro</li>
            <li>Up to 10 students</li>
            <li>Admin dashboard</li>
          </ul>
          <button onClick={handleTeamsPlan} className="btn-primary" style={{ padding: '12px', borderRadius: '50px' }}>Contact Sales</button>
        </div>
      </div>

      {/* Payment Modal */}
      {showPaymentModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(15, 23, 42, 0.7)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 9999, padding: '20px' }}>
          <div style={{ background: 'white', padding: '35px', borderRadius: '16px', width: '100%', maxWidth: '450px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h2 style={{ fontSize: '22px', fontWeight: '700', color: '#0f172a' }}>Payment Details</h2>
              <button onClick={() => setShowPaymentModal(false)} style={{ background: 'transparent', border: 'none', cursor: 'pointer', fontSize: '24px', color: '#94a3b8' }}><FiX /></button>
            </div>
            <p style={{ fontSize: '14px', color: '#64748b', marginBottom: '20px' }}>You are upgrading to the <strong>{selectedPlan}</strong> plan ($5/month).</p>
            
            <form onSubmit={handlePaymentSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              
              <div style={{ display: 'flex', gap: '10px', marginBottom: '10px' }}>
                <button type="button" onClick={() => setPaymentData({ ...paymentData, method: 'bank' })} style={{ flex: 1, padding: '10px', borderRadius: '8px', border: paymentData.method === 'bank' ? '2px solid #0d9488' : '1px solid #e2e8f0', background: paymentData.method === 'bank' ? '#f0fdfa' : 'white', fontWeight: '600', cursor: 'pointer', color: '#0f172a' }}>Bank Transfer</button>
                <button type="button" onClick={() => setPaymentData({ ...paymentData, method: 'card' })} style={{ flex: 1, padding: '10px', borderRadius: '8px', border: paymentData.method === 'card' ? '2px solid #0d9488' : '1px solid #e2e8f0', background: paymentData.method === 'card' ? '#f0fdfa' : 'white', fontWeight: '600', cursor: 'pointer', color: '#0f172a' }}>Credit Card</button>
              </div>

              {paymentData.method === 'bank' && (
                <>
                  <div>
                    <label style={{ fontSize: '13px', fontWeight: '600', color: '#475569', marginBottom: '5px', display: 'block' }}>Bank Name</label>
                    <input type="text" disabled value="DeadlineGuard Bank Ltd." style={{ width: '100%', padding: '12px', border: '1px solid #e2e8f0', borderRadius: '8px', background: '#f8fafc', color: '#94a3b8' }} />
                  </div>
                  <div>
                    <label style={{ fontSize: '13px', fontWeight: '600', color: '#475569', marginBottom: '5px', display: 'block' }}>Account Number</label>
                    <input type="text" required placeholder="1234567890" value={paymentData.accountNumber} onChange={(e) => setPaymentData({ ...paymentData, accountNumber: e.target.value })} style={{ width: '100%', padding: '12px', border: '1px solid #e2e8f0', borderRadius: '8px', outline: 'none' }} />
                  </div>
                </>
              )}

              {paymentData.method === 'card' && (
                <>
                  <div>
                    <label style={{ fontSize: '13px', fontWeight: '600', color: '#475569', marginBottom: '5px', display: 'block' }}>Card Number</label>
                    <input type="text" required placeholder="4242 4242 4242 4242" maxLength="19" value={paymentData.cardNumber} onChange={(e) => setPaymentData({ ...paymentData, cardNumber: e.target.value })} style={{ width: '100%', padding: '12px', border: '1px solid #e2e8f0', borderRadius: '8px', outline: 'none' }} />
                  </div>
                  <div style={{ display: 'flex', gap: '10px' }}>
                    <div style={{ flex: 1 }}>
                      <label style={{ fontSize: '13px', fontWeight: '600', color: '#475569', marginBottom: '5px', display: 'block' }}>Expiry</label>
                      <input type="text" required placeholder="MM/YY" maxLength="5" value={paymentData.expiry} onChange={(e) => setPaymentData({ ...paymentData, expiry: e.target.value })} style={{ width: '100%', padding: '12px', border: '1px solid #e2e8f0', borderRadius: '8px', outline: 'none' }} />
                    </div>
                    <div style={{ flex: 1 }}>
                      <label style={{ fontSize: '13px', fontWeight: '600', color: '#475569', marginBottom: '5px', display: 'block' }}>CVV</label>
                      <input type="text" required placeholder="123" maxLength="3" value={paymentData.cvv} onChange={(e) => setPaymentData({ ...paymentData, cvv: e.target.value })} style={{ width: '100%', padding: '12px', border: '1px solid #e2e8f0', borderRadius: '8px', outline: 'none' }} />
                    </div>
                  </div>
                </>
              )}

              <button type="submit" className="btn-primary" style={{ padding: '14px', borderRadius: '50px', marginTop: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                <FiCreditCard /> Pay & Upgrade
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Contact Sales Modal */}
      {showContactModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(15, 23, 42, 0.7)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 9999, padding: '20px' }}>
          <div style={{ background: 'white', padding: '35px', borderRadius: '16px', width: '100%', maxWidth: '450px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h2 style={{ fontSize: '22px', fontWeight: '700', color: '#0f172a' }}>Contact Sales</h2>
              <button onClick={() => setShowContactModal(false)} style={{ background: 'transparent', border: 'none', cursor: 'pointer', fontSize: '24px', color: '#94a3b8' }}><FiX /></button>
            </div>
            <p style={{ fontSize: '14px', color: '#64748b', marginBottom: '20px' }}>Tell us about your institution. Our team will reach out within 24 hours.</p>
            
            <form onSubmit={handleContactSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              <div>
                <label style={{ fontSize: '13px', fontWeight: '600', color: '#475569', marginBottom: '5px', display: 'block' }}>Your Name</label>
                <input type="text" required placeholder="John Doe" value={contactData.name} onChange={(e) => setContactData({ ...contactData, name: e.target.value })} style={{ width: '100%', padding: '12px', border: '1px solid #e2e8f0', borderRadius: '8px', outline: 'none' }} />
              </div>
              <div>
                <label style={{ fontSize: '13px', fontWeight: '600', color: '#475569', marginBottom: '5px', display: 'block' }}>Email Address</label>
                <input type="email" required placeholder="prionty@university.edu" value={contactData.email} onChange={(e) => setContactData({ ...contactData, email: e.target.value })} style={{ width: '100%', padding: '12px', border: '1px solid #e2e8f0', borderRadius: '8px', outline: 'none' }} />
              </div>
              <div>
                <label style={{ fontSize: '13px', fontWeight: '600', color: '#475569', marginBottom: '5px', display: 'block' }}>Message</label>
                <textarea required rows="3" placeholder="Tell us about your institution..." value={contactData.message} onChange={(e) => setContactData({ ...contactData, message: e.target.value })} style={{ width: '100%', padding: '12px', border: '1px solid #e2e8f0', borderRadius: '8px', outline: 'none', resize: 'vertical' }}></textarea>
              </div>
              <button type="submit" className="btn-primary" style={{ padding: '14px', borderRadius: '50px', marginTop: '10px' }}>Send Message</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}