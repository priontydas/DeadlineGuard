import React from 'react';
import { FiSearch, FiBell, FiCalendar, FiClock, FiPlus, FiTrash2 } from 'react-icons/fi';
import { Link } from 'react-router-dom';

export default function DemoDashboard() {
  const demoAssignments = [
    { id: 1, title: 'Research Paper: AI in Education', course: 'CS301', dueDate: 'Jan 31', priority: 'High' },
    { id: 2, title: 'Lab Report 4', course: 'CHEM201', dueDate: 'Feb 3', priority: 'Medium' },
    { id: 3, title: 'Essay: Modernism in Literature', course: 'ENG202', dueDate: 'Feb 4', priority: 'Medium' },
    { id: 4, title: 'Problem Set 5', course: 'MATH221', dueDate: 'Feb 6', priority: 'High' },
    { id: 5, title: 'Group Presentation', course: 'BUS150', dueDate: 'Feb 10', priority: 'Low' },
  ];

  const completedCount = 3;
  const totalCount = 5;
  const progressPercent = 60;

  // Dynamic Greeting based on Time
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning! 🌅';
    if (hour < 18) return 'Good afternoon! ☀️';
    return 'Good evening! 🌙';
  };

  return (
    <div style={{ color: '#1e293b', background: '#f8fafc', minHeight: '100vh', padding: '30px' }}>
      
      {/* Top Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px', flexWrap: 'wrap', gap: '15px' }}>
        <div>
          <h1 style={{ fontSize: '28px', fontWeight: '700', color: '#0f172a' }}>{getGreeting()} </h1>
          <p style={{ color: '#64748b', marginTop: '4px', fontSize: '15px' }}>
            Welcome to <strong>DeadlineGuard</strong>: A Smart Assignment & Deadline Tracker for Students
          </p>
        </div>
        <div style={{ display: 'flex', gap: '15px', alignItems: 'center', flexWrap: 'wrap' }}>
          <div style={{ background: 'white', padding: '10px 15px', borderRadius: '10px', border: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', gap: '10px', minWidth: '250px' }}>
            <FiSearch style={{ color: '#94a3b8' }} />
            <input type="text" placeholder="Search assignments..." style={{ border: 'none', outline: 'none', width: '100%', fontSize: '14px', background: 'transparent' }} />
          </div>
          <div style={{ position: 'relative', cursor: 'pointer' }}><FiBell style={{ fontSize: '22px', color: '#475569' }} /><div style={{ position: 'absolute', top: 0, right: 0, width: '8px', height: '8px', background: '#ef4444', borderRadius: '50%' }}></div></div>
          <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: '#0d9488', color: 'white', display: 'flex', justifyContent: 'center', alignItems: 'center', fontWeight: '700' }}>A</div>
        </div>
      </div>

      {/* Stats Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '30px' }}>
        {[
          { label: 'Total Assignments', val: totalCount, icon: '📋', color: '#0d9488', bg: '#f0fdfa' },
          { label: 'Completed', val: completedCount, icon: '✅', color: '#10b981', bg: '#ecfdf5' },
          { label: 'Remaining', val: totalCount - completedCount, icon: '⏳', color: '#f59e0b', bg: '#fffbeb' },
          { label: 'Overall Progress', val: `${progressPercent}%`, icon: '🎯', color: '#3b82f6', bg: '#eff6ff' },
        ].map((stat, i) => (
          <div key={i} style={{ background: 'white', padding: '20px', borderRadius: '16px', border: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', gap: '15px' }}>
            <div style={{ fontSize: '24px', background: stat.bg, padding: '12px', borderRadius: '12px' }}>{stat.icon}</div>
            <div><h3 style={{ fontSize: '22px', fontWeight: '700', color: '#0f172a', margin: 0 }}>{stat.val}</h3><p style={{ color: '#64748b', fontSize: '13px', margin: 0 }}>{stat.label}</p></div>
          </div>
        ))}
      </div>

      {/* Main Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '20px' }}>
        <div style={{ background: 'white', padding: '25px', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h2 style={{ fontSize: '20px', fontWeight: '700' }}>Assignments (Demo)</h2>
            <button disabled style={{ background: '#94a3b8', color: 'white', border: 'none', padding: '10px 18px', borderRadius: '8px', cursor: 'not-allowed', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '5px' }}>
              <FiPlus /> Add Assignment
            </button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {demoAssignments.map(task => (
              <div key={task.id} style={{ padding: '15px', borderRadius: '12px', border: '1px solid #f1f5f9', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
                  <div style={{ width: '45px', height: '45px', borderRadius: '10px', background: '#f8fafc', display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '20px', border: '1px solid #e2e8f0' }}>📄</div>
                  <div><h3 style={{ fontSize: '15px', fontWeight: '600', color: '#0f172a', margin: 0 }}>{task.title}</h3><p style={{ color: '#64748b', fontSize: '12px', margin: 0 }}>{task.course} • Due: {task.dueDate}</p></div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                  <span style={{ background: task.priority === 'High' ? '#fee2e2' : task.priority === 'Medium' ? '#fef3c7' : '#dcfce7', color: task.priority === 'High' ? '#ef4444' : task.priority === 'Medium' ? '#d97706' : '#16a34a', padding: '4px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: '600' }}>{task.priority}</span>
                  <button disabled style={{ color: '#cbd5e1', background: 'transparent', border: 'none', cursor: 'not-allowed', fontSize: '18px' }}><FiTrash2 /></button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ background: 'white', padding: '20px', borderRadius: '16px', border: '1px solid #e2e8f0', textAlign: 'center' }}>
            <h3 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '20px' }}>📊 Your Progress</h3>
            <div style={{ width: '120px', height: '120px', borderRadius: '50%', background: `conic-gradient(#0d9488 ${progressPercent}%, #e2e8f0 0)`, display: 'flex', justifyContent: 'center', alignItems: 'center', margin: '0 auto' }}>
              <div style={{ width: '90px', height: '90px', borderRadius: '50%', background: 'white', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
                <span style={{ fontSize: '22px', fontWeight: '700' }}>{progressPercent}%</span><span style={{ fontSize: '11px', color: '#64748b' }}>Complete</span>
              </div>
            </div>
          </div>

          <div style={{ background: 'white', padding: '20px', borderRadius: '16px', border: '1px solid #e2e8f0', textAlign: 'center' }}>
             <h3 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '15px' }}>🔒 Demo Mode</h3>
             <p style={{ fontSize: '13px', color: '#64748b', marginBottom: '15px', lineHeight: '1.5' }}>You are viewing a demo. To add assignments and track progress, please create an account.</p>
             <Link to="/register" style={{ display: 'block', background: '#0d9488', color: 'white', padding: '10px', borderRadius: '8px', textDecoration: 'none', fontWeight: '600', fontSize: '14px' }}>Create Free Account</Link>
          </div>
        </div>
      </div>
    </div>
  );
}