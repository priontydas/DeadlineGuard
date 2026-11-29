import React from 'react';
import toast from 'react-hot-toast';
import { FiBriefcase, FiMapPin, FiClock, FiArrowRight } from 'react-icons/fi';

export default function Careers() {
  const handleApply = (jobTitle) => {
    toast.success(`Application for "${jobTitle}" submitted successfully! 🎉 Our HR team will contact you soon.`, { duration: 4000 });
  };

  const jobs = [
    { title: 'Senior React Developer', type: 'Full-time', location: 'Remote', desc: 'Build and maintain the frontend of our web app using React and Tailwind CSS.', icon: '💻' },
    { title: 'Backend Engineer (Node.js)', type: 'Full-time', location: 'Remote', desc: 'Design and scale our REST APIs and MongoDB database architecture.', icon: '⚙️' },
    { title: 'UI/UX Designer', type: 'Contract', location: 'Remote', desc: 'Create intuitive wireframes and high-fidelity mockups for new features.', icon: '🎨' },
    { title: 'Marketing Intern', type: 'Internship', location: 'Hybrid', desc: 'Help us reach more students through social media and content marketing.', icon: '📈' },
  ];

  return (
    <div className="page-container">
      <div style={{ background: '#0f172a', padding: '60px 40px', borderRadius: '24px', marginBottom: '50px', textAlign: 'center', color: 'white' }}>
        <h1 style={{ fontSize: '42px', fontWeight: '800', marginBottom: '15px' }}>Join Our Mission</h1>
        <p style={{ fontSize: '18px', color: '#94a3b8', maxWidth: '600px', margin: '0 auto', lineHeight: '1.6' }}>We are a remote-first team of passionate individuals dedicated to improving education through technology.</p>
      </div>

      <h2 style={{ fontSize: '28px', fontWeight: '700', color: '#0f172a', marginBottom: '25px' }}>Open Positions</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        {jobs.map((job, i) => (
          <div key={i} style={{ background: 'white', padding: '25px', borderRadius: '16px', border: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px' }}>
            <div style={{ display: 'flex', gap: '20px', alignItems: 'flex-start' }}>
              <div style={{ background: '#f0fdfa', padding: '12px', borderRadius: '12px', fontSize: '24px' }}>{job.icon}</div>
              <div>
                <h3 style={{ fontSize: '18px', fontWeight: '700', color: '#0f172a', marginBottom: '8px' }}>{job.title}</h3>
                <div style={{ display: 'flex', gap: '15px', marginBottom: '10px', flexWrap: 'wrap' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '13px', color: '#64748b' }}><FiBriefcase /> {job.type}</span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '13px', color: '#64748b' }}><FiMapPin /> {job.location}</span>
                </div>
                <p style={{ color: '#64748b', fontSize: '14px', lineHeight: '1.5' }}>{job.desc}</p>
              </div>
            </div>
            <button onClick={() => handleApply(job.title)} className="btn-primary" style={{ padding: '12px 24px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              Apply Now <FiArrowRight />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}