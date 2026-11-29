import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  const [language, setLanguage] = useState('en');

  const translations = {
    en: {
      product: 'Product', resources: 'Resources', company: 'Company', for: 'DeadlineGuard for',
      features: 'Features', pricing: 'Pricing', dashboard: 'Dashboard', community: 'Community',
      help: 'Help Center', forum: 'Forum', notes: 'Study Notes', calendar: 'Calendar',
      about: 'About Us', careers: 'Careers', privacy: 'Privacy Policy', terms: 'Terms of Service',
      students: 'Students', universities: 'Universities', studygroups: 'Study Groups', developers: 'Developers',
      copyright: '© 2026 DeadlineGuard, Inc.'
    },
    bn: {
      product: 'প্রোডাক্ট', resources: 'রিসোর্স', company: 'কোম্পানি', for: 'ডেডলাইনগার্ড কাদের জন্য',
      features: 'ফিচারস', pricing: 'প্রাইসিং', dashboard: 'ড্যাশবোর্ড', community: 'কমিউনিটি',
      help: 'হেল্প সেন্টার', forum: 'ফোরাম', notes: 'স্টাডি নোটস', calendar: 'ক্যালেন্ডার',
      about: 'আমাদের সম্পর্কে', careers: 'ক্যারিয়ার', privacy: 'প্রাইভেসি পলিসি', terms: 'টার্মস অফ সার্ভিস',
      students: 'স্টুডেন্টস', universities: 'ইউনিভার্সিটিস', studygroups: 'স্টাডি গ্রুপস', developers: 'ডেভেলপারস',
      copyright: '© ২০২৬ ডেডলাইনগার্ড, ইনক.'
    }
  };

  const t = translations[language];

  return (
    <footer className="main-footer">
      <div className="footer-content">
        <div className="footer-brand">
          <Link to="/" className="text-logo" style={{ 
            background: 'linear-gradient(90deg, #ffffff, #ccfbf1)', 
            WebkitBackgroundClip: 'text', 
            WebkitTextFillColor: 'transparent' 
          }}>
            DeadlineGuard
          </Link>
          <p className="notion-quote">“We shape our tools,<br /> and thereafter our tools shape us.”</p>
          <p className="quote-author">Marshall McLuhan</p>
        </div>

        <div className="footer-column">
          <h4>{t.product}</h4>
          <Link to="/">{t.features}</Link>
          <Link to="/pricing">{t.pricing}</Link>
          <Link to="/dashboard">{t.dashboard}</Link>
          <Link to="/community">{t.community}</Link>
        </div>

        <div className="footer-column">
          <h4>{t.resources}</h4>
          <Link to="/help">{t.help}</Link>
          <Link to="/forum">{t.forum}</Link>
          <Link to="/notes">{t.notes}</Link>
          <Link to="/calendar">{t.calendar}</Link>
        </div>

        <div className="footer-column">
          <h4>{t.company}</h4>
          <Link to="/about">{t.about}</Link>
          <Link to="/careers">{t.careers}</Link>
          <Link to="/privacy">{t.privacy}</Link>
          <Link to="/terms">{t.terms}</Link>
        </div>

        <div className="footer-column">
          <h4>{t.for}</h4>
          <Link to="/dashboard">{t.students}</Link>
          <Link to="/universities">{t.universities}</Link>
          <Link to="/study-groups">{t.studygroups}</Link>
          <Link to="/developers">{t.developers}</Link>
        </div>
      </div>

      <div className="footer-bottom">
        <p>{t.copyright}</p>
        <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
          <select 
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            style={{ background: 'transparent', color: '#94A3B8', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '6px', padding: '5px 10px', cursor: 'pointer', outline: 'none' }}
          >
            <option value="en" style={{ background: '#0F172A' }}>🌐 English (US)</option>
            <option value="bn" style={{ background: '#0F172A' }}>🌐 বাংলা (Bangla)</option>
          </select>
        </div>
      </div>
    </footer>
  );
}