import React, { useState } from 'react';
export default function AboutUs() {
  const [openFaq, setOpenFaq] = useState(null);
  const faqs = [
    { q: 'What makes DeadlineGuard different?', a: 'Unlike basic to-do lists, we use smart algorithms to prioritize your tasks based on deadline proximity and course weight, integrating directly into your academic workflow.' },
    { q: 'Is my data secure?', a: 'Absolutely. We use industry-standard encryption (SSL) and secure MongoDB Atlas cloud storage to ensure your academic data remains private and safe.' },
    { q: 'Can I sync my university portal?', a: 'We are currently developing a browser extension that will allow seamless syncing with Canvas and Blackboard. Stay tuned for our Pro launch!' },
    { q: 'Do you offer student discounts?', a: 'Yes! Our Pro plan is heavily discounted for students with a valid .edu email address. Contact our support team to avail this offer.' },
    { q: 'How do I reset my password?', a: 'Click on "Forgot Password" on the login page. We will send a secure reset link to your registered email address immediately.' },
  ];

  return (
    <div className="page-container">
      <h1 className="page-title">About DeadlineGuard</h1>
      <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap', marginBottom: '60px', alignItems: 'center' }}>
        <div style={{ flex: 1, minWidth: '300px' }}>
          <p className="page-subtitle">We are a team of passionate educators and engineers who believe that student success shouldn't be hindered by poor time management.</p>
          <p style={{ color: '#475569', lineHeight: '1.8', marginBottom: '20px' }}>Founded in 2024, DeadlineGuard was born out of a simple frustration: missing assignments due to scattered information. We built a centralized workspace that not only tracks deadlines but actively helps you manage your time.</p>
          <p style={{ color: '#475569', lineHeight: '1.8' }}>Today, we help thousands of students across the globe stay on track, reduce stress, and achieve their academic goals.</p>
        </div>
        <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Team" style={{ flex: 1, minWidth: '300px', borderRadius: '16px', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }} />
      </div>

      <h2 style={{ fontSize: '28px', fontWeight: '800', marginBottom: '20px', color: '#0f172a' }}>Frequently Asked Questions</h2>
      <div>
        {faqs.map((faq, i) => (
          <div key={i} className="faq-item" onClick={() => setOpenFaq(openFaq === i ? null : i)}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ fontSize: '16px', fontWeight: '600' }}>{faq.q}</h3>
              <span style={{ fontSize: '20px', color: '#7c3aed' }}>{openFaq === i ? '−' : '+'}</span>
            </div>
            {openFaq === i && <p style={{ marginTop: '15px', color: '#64748b', fontSize: '14px', lineHeight: '1.6' }}>{faq.a}</p>}
          </div>
        ))}
      </div>
    </div>
  );
}