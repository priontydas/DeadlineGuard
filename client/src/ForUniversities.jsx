import React from 'react';
import toast from 'react-hot-toast';
import { FiCheckCircle, FiArrowRight, FiUsers, FiBarChart2, FiBookOpen } from 'react-icons/fi';

export default function ForUniversities() {
  const handleRequestDemo = () => {
    toast.success('Demo request sent! Our team will contact you within 24 hours. 🎓');
  };

  const features = [
    { icon: <FiUsers />, title: 'Bulk Licensing', desc: 'Get discounted rates for 100+ students. Easy billing and admin dashboard for faculty.' },
    { icon: <FiBookOpen />, title: 'LMS Integration', desc: 'Seamlessly integrate with Canvas, Blackboard, and Moodle to sync assignments automatically.' },
    { icon: <FiBarChart2 />, title: 'Student Analytics', desc: 'Monitor student engagement and deadline compliance with real-time dashboards.' },
  ];

  return (
    <div className="page-container">
      <div style={{ textAlign: 'center', marginBottom: '50px' }}>
        <h1 className="page-title">DeadlineGuard for Universities 🏛️</h1>
        <p className="page-subtitle" style={{ maxWidth: '600px', margin: '0 auto' }}>Empower your students with smart academic management tools. Reduce stress, improve outcomes.</p>
      </div>

      <img src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" alt="University" style={{ width: '100%', height: '350px', objectFit: 'cover', borderRadius: '24px', marginBottom: '40px' }} />
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px', marginBottom: '50px' }}>
        {features.map((feature, i) => (
          <div key={i} style={{ background: 'white', padding: '30px', borderRadius: '16px', border: '1px solid #e2e8f0', transition: 'all 0.2s' }}
            onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 10px 20px rgba(0,0,0,0.05)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}
          >
            <div style={{ color: '#0d9488', fontSize: '32px', marginBottom: '15px' }}>{feature.icon}</div>
            <h3 style={{ fontSize: '20px', fontWeight: '700', color: '#0f172a', marginBottom: '10px' }}>{feature.title}</h3>
            <p style={{ color: '#64748b', fontSize: '14px', lineHeight: '1.6' }}>{feature.desc}</p>
          </div>
        ))}
      </div>

      <div style={{ background: '#f0fdfa', padding: '40px', borderRadius: '24px', border: '1px solid #ccfbf1', textAlign: 'center' }}>
        <h2 style={{ fontSize: '28px', fontWeight: '800', color: '#0f172a', marginBottom: '15px' }}>Ready to bring DeadlineGuard to your campus?</h2>
        <p style={{ color: '#475569', marginBottom: '25px' }}>Request a free demo for your institution.</p>
        <button onClick={handleRequestDemo} className="btn-primary" style={{ padding: '14px 30px', fontSize: '16px', display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
          Request Demo <FiArrowRight />
        </button>
      </div>
    </div>
  );
}