import React from 'react';
import { Link } from 'react-router-dom';
import { FiCheckCircle, FiSearch, FiSettings, FiCalendar, FiBookOpen, FiBarChart2, FiTarget, FiArrowRight } from 'react-icons/fi';

export default function FeaturesPage() {
  const features = [
    { icon: <FiCheckCircle />, title: 'Capture Assignments', desc: 'Bring all your assignments into one organized system of record. Never miss a deadline again.', color: '#0d9488', bg: '#f0fdfa' },
    { icon: <FiSearch />, title: 'Find Anything Fast', desc: 'Get answers instantly—search by course, priority, or deadline. Your academic life, simplified.', color: '#0284c7', bg: '#e0f2fe' },
    { icon: <FiSettings />, title: 'Automate Reminders', desc: 'Keep work moving 24/7 with automated email reminders. Focus on studying, not remembering.', color: '#d97706', bg: '#fef3c7' },
    { icon: <FiCalendar />, title: 'Calendar View', desc: 'See all your deadlines in a beautiful calendar view. Plan your week with confidence.', color: '#ef4444', bg: '#fee2e2' },
    { icon: <FiBookOpen />, title: 'Course Tracking', desc: 'Track progress across all your courses. Edit, update, and manage everything in one place.', color: '#8b5cf6', bg: '#f3e8ff' },
    { icon: <FiBarChart2 />, title: 'Progress Analytics', desc: 'See your weekly study activity and overall completion rate with beautiful charts.', color: '#10b981', bg: '#ecfdf5' },
    { icon: <FiTarget />, title: 'Focus Mode', desc: 'Pomodoro-style timer to help you stay productive during study sessions.', color: '#3b82f6', bg: '#eff6ff' },
  ];

  return (
    <div style={{ background: '#f8fafc', minHeight: '100vh', padding: '80px 20px' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h1 style={{ fontSize: '48px', fontWeight: '800', color: '#0f172a', marginBottom: '15px', letterSpacing: '-1px' }}>
            Everything you need to <span style={{ color: '#0d9488' }}>succeed</span>
          </h1>
          <p style={{ fontSize: '18px', color: '#64748b', maxWidth: '600px', margin: '0 auto' }}>
            Powerful features designed to help students stay on track and ace their semester.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '25px' }}>
          {features.map((f, i) => (
            <div key={i} style={{ 
              background: 'white', padding: '35px', borderRadius: '20px', 
              border: '1px solid #e2e8f0', transition: 'all 0.3s',
              cursor: 'pointer'
            }}
            onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = '0 15px 30px rgba(0,0,0,0.08)'; e.currentTarget.style.borderColor = f.color; }}
            onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.borderColor = '#e2e8f0'; }}
            >
              <div style={{ width: '60px', height: '60px', background: f.bg, color: f.color, borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '26px', marginBottom: '20px' }}>
                {f.icon}
              </div>
              <h3 style={{ fontSize: '18px', fontWeight: '700', color: '#0f172a', marginBottom: '10px' }}>{f.title}</h3>
              <p style={{ color: '#64748b', fontSize: '14px', lineHeight: '1.6' }}>{f.desc}</p>
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: '60px' }}>
          <Link to="/dashboard" style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', background: '#0d9488', color: 'white', padding: '16px 32px', borderRadius: '50px', fontSize: '16px', fontWeight: '600', textDecoration: 'none', boxShadow: '0 10px 25px rgba(13, 148, 136, 0.3)' }}>
            Go to Dashboard <FiArrowRight />
          </Link>
        </div>

      </div>
    </div>
  );
}