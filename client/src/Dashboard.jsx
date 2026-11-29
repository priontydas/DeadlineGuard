import React, { useState, useEffect } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { FiSearch, FiBell, FiCalendar, FiClock, FiPlus, FiTrash2, FiSettings, FiLogOut, FiCheckCircle, FiCircle } from 'react-icons/fi';
import { Link, useNavigate } from 'react-router-dom';

export default function Dashboard() {
  const navigate = useNavigate();
  const [assignments, setAssignments] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({ title: '', course: '', dueDate: '', priority: 'Medium' });
  const [hoverBtn, setHoverBtn] = useState(false);
  const [hoverSave, setHoverSave] = useState(false);
  const [hoverCancel, setHoverCancel] = useState(false);
  
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [user, setUser] = useState(null);

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning! 🌅';
    if (hour < 18) return 'Good afternoon! ☀️';
    return 'Good evening! 🌙';
  };

  useEffect(() => { 
    fetchAssignments(); 
    const storedUser = localStorage.getItem('user');
    if (storedUser) setUser(JSON.parse(storedUser));
  }, []);

  const fetchAssignments = async () => {
    try { 
      const res = await axios.get('http://localhost:5000/api/assignments'); 
      setAssignments(res.data); 
    } catch (err) { 
      console.log(err); 
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title || !formData.course || !formData.dueDate) return toast.error('Please fill all fields!');
    try { 
      await axios.post('http://localhost:5000/api/assignments', formData); 
      toast.success('Added! 🎉'); 
      setShowModal(false); 
      setFormData({ title: '', course: '', dueDate: '', priority: 'Medium' }); 
      fetchAssignments(); 
    } catch (err) { 
      toast.error('Failed!'); 
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this assignment?')) return;
    try { 
      await axios.delete(`http://localhost:5000/api/assignments/${id}`); 
      toast.success('Deleted!'); 
      fetchAssignments(); 
    } catch (err) { 
      toast.error('Failed!'); 
    }
  };

  const handleToggleComplete = async (id) => {
    try {
      await axios.patch(`http://localhost:5000/api/assignments/${id}/toggle`);
      toast.success('Status updated! ✅');
      fetchAssignments();
    } catch (err) {
      toast.error('Failed to update status');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.removeItem('isGuest');
    toast.success('Logged out successfully!');
    window.location.href = '/';
  };

  const completedCount = assignments.filter(a => a.status === 'Completed').length;
  const totalCount = assignments.length;
  const progressPercent = totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100);

  const upcoming = [...assignments].sort((a, b) => new Date(a.deadline) - new Date(b.deadline)).slice(0, 3);

  return (
    <div style={{ color: '#1e293b', background: '#f8fafc', minHeight: '100vh', padding: '30px' }}>
      
      {/* Top Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px', flexWrap: 'wrap', gap: '15px' }}>
        <div>
          <h1 style={{ fontSize: '28px', fontWeight: '700', color: '#0f172a' }}>{getGreeting()}</h1>
          <p style={{ color: '#64748b', marginTop: '4px', fontSize: '15px' }}>
            Welcome to <strong>DeadlineGuard</strong>: A Smart Assignment & Deadline Tracker for Students
          </p>
        </div>
        <div style={{ display: 'flex', gap: '15px', alignItems: 'center', flexWrap: 'wrap' }}>
          <div style={{ background: 'white', padding: '10px 15px', borderRadius: '10px', border: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', gap: '10px', minWidth: '250px' }}>
            <FiSearch style={{ color: '#94a3b8' }} />
            <input type="text" placeholder="Search assignments..." style={{ border: 'none', outline: 'none', width: '100%', fontSize: '14px', background: 'transparent' }} />
          </div>

          {/* Notification Bell */}
          <div style={{ position: 'relative' }}>
            <div 
              onClick={() => { setShowNotifications(!showNotifications); setShowProfile(false); }}
              style={{ cursor: 'pointer', padding: '8px', borderRadius: '50%', background: '#f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', transition: 'background 0.2s' }}
              onMouseEnter={(e) => e.currentTarget.style.background = '#e2e8f0'}
              onMouseLeave={(e) => e.currentTarget.style.background = '#f1f5f9'}
            >
              <FiBell style={{ fontSize: '20px', color: '#475569' }} />
              {upcoming.length > 0 && (
                <div style={{ position: 'absolute', top: '6px', right: '6px', width: '8px', height: '8px', background: '#ef4444', borderRadius: '50%' }}></div>
              )}
            </div>
            
            {showNotifications && (
              <div style={{ position: 'absolute', top: '45px', right: '0', width: '300px', background: 'white', borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 10px 30px rgba(0,0,0,0.1)', zIndex: 100, overflow: 'hidden' }}>
                <div style={{ padding: '15px', borderBottom: '1px solid #e2e8f0', fontWeight: '600', fontSize: '14px', color: '#0f172a' }}>Notifications</div>
                {upcoming.length === 0 ? (
                  <div style={{ padding: '20px', textAlign: 'center', fontSize: '13px', color: '#94a3b8' }}>No new notifications</div>
                ) : (
                  upcoming.map(task => (
                    <div key={task._id} style={{ padding: '12px 15px', borderBottom: '1px solid #f1f5f9', display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                      <div style={{ width: '8px', height: '8px', background: '#0d9488', borderRadius: '50%', marginTop: '6px' }}></div>
                      <div>
                        <p style={{ fontSize: '13px', fontWeight: '600', color: '#0f172a', margin: 0 }}>{task.title}</p>
                        <p style={{ fontSize: '11px', color: '#64748b', margin: 0 }}>Due: {task.deadline} • {task.course}</p>
                      </div>
                    </div>
                  ))
                )}
                <div style={{ padding: '10px', textAlign: 'center', background: '#f8fafc', borderTop: '1px solid #e2e8f0' }}>
                  <Link to="/calendar" onClick={() => setShowNotifications(false)} style={{ fontSize: '12px', color: '#0d9488', fontWeight: '600', textDecoration: 'none' }}>View All Deadlines →</Link>
                </div>
              </div>
            )}
          </div>

          {/* Profile Avatar */}
          <div style={{ position: 'relative' }}>
            <div 
              onClick={() => { setShowProfile(!showProfile); setShowNotifications(false); }}
              style={{ width: '40px', height: '40px', borderRadius: '50%', background: '#0d9488', color: 'white', display: 'flex', justifyContent: 'center', alignItems: 'center', fontWeight: '700', cursor: 'pointer', fontSize: '16px', transition: 'transform 0.2s' }}
              onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
              onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
            >
              {user?.name ? user.name.charAt(0).toUpperCase() : 'A'}
            </div>

            {showProfile && (
              <div style={{ position: 'absolute', top: '50px', right: '0', width: '220px', background: 'white', borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 10px 30px rgba(0,0,0,0.1)', zIndex: 100, overflow: 'hidden' }}>
                <div style={{ padding: '15px', borderBottom: '1px solid #e2e8f0' }}>
                  <p style={{ fontSize: '14px', fontWeight: '600', color: '#0f172a', margin: 0 }}>{user?.name || 'Student'}</p>
                  <p style={{ fontSize: '12px', color: '#64748b', margin: 0 }}>{user?.email || 'student@univ.edu'}</p>
                </div>
                <Link to="/settings" onClick={() => setShowProfile(false)} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '12px 15px', fontSize: '13px', color: '#475569', textDecoration: 'none', borderBottom: '1px solid #f1f5f9' }}>
                  <FiSettings /> Settings
                </Link>
                <div onClick={handleLogout} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '12px 15px', fontSize: '13px', color: '#ef4444', cursor: 'pointer' }}>
                  <FiLogOut /> Logout
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="dashboard-grid-4">
        {[
          { label: 'Total Assignments', val: totalCount, icon: '📋', color: '#0d9488', bg: '#f0fdfa' },
          { label: 'Completed', val: completedCount, icon: '✅', color: '#10b981', bg: '#ecfdf5' },
          { label: 'Remaining', val: totalCount - completedCount, icon: '⏳', color: '#f59e0b', bg: '#fffbeb' },
          { label: 'Overall Progress', val: `${progressPercent}%`, icon: '🎯', color: '#3b82f6', bg: '#eff6ff' },
        ].map((stat, i) => (
          <div key={i} style={{ background: 'white', padding: '20px', borderRadius: '16px', border: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', gap: '15px', transition: 'all 0.2s' }}
            onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 8px 20px rgba(0,0,0,0.06)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}
          >
            <div style={{ fontSize: '24px', background: stat.bg, padding: '12px', borderRadius: '12px' }}>{stat.icon}</div>
            <div><h3 style={{ fontSize: '22px', fontWeight: '700', color: '#0f172a', margin: 0 }}>{stat.val}</h3><p style={{ color: '#64748b', fontSize: '13px', margin: 0 }}>{stat.label}</p></div>
          </div>
        ))}
      </div>

      {/* Main Grid */}
      <div className="dashboard-main-grid">
        <div style={{ background: 'white', padding: '25px', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '10px' }}>
            <h2 style={{ fontSize: '20px', fontWeight: '700' }}>Assignments</h2>
            <button 
              onClick={() => setShowModal(true)} 
              onMouseEnter={() => setHoverBtn(true)}
              onMouseLeave={() => setHoverBtn(false)}
              style={{ 
                background: hoverBtn ? '#0f766e' : '#0d9488', 
                color: 'white', border: 'none', padding: '10px 18px', borderRadius: '8px', cursor: 'pointer', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '5px', transition: 'all 0.2s',
                transform: hoverBtn ? 'translateY(-2px)' : 'translateY(0)',
                boxShadow: hoverBtn ? '0 4px 12px rgba(13, 148, 136, 0.3)' : 'none'
              }}
            >
              <FiPlus /> Add Assignment
            </button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {assignments.length === 0 ? <p style={{ textAlign: 'center', color: '#94a3b8', padding: '20px' }}>No assignments yet.</p> : assignments.map(task => (
              <div key={task._id} style={{ padding: '15px', borderRadius: '12px', border: '1px solid #f1f5f9', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px', transition: 'all 0.2s' }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = '#0d9488'; e.currentTarget.style.background = '#f8fafc'; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = '#f1f5f9'; e.currentTarget.style.background = 'white'; }}
              >
                <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
                  <div 
                    onClick={() => handleToggleComplete(task._id)}
                    style={{ width: '45px', height: '45px', borderRadius: '10px', background: task.status === 'Completed' ? '#dcfce7' : '#f8fafc', display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '20px', border: '1px solid #e2e8f0', cursor: 'pointer', transition: 'all 0.2s' }}
                    onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
                    onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                  >
                    {task.status === 'Completed' ? <FiCheckCircle style={{ color: '#16a34a' }} /> : <FiCircle style={{ color: '#94a3b8' }} />}
                  </div>
                  <div>
                    <h3 style={{ fontSize: '15px', fontWeight: '600', color: task.status === 'Completed' ? '#94a3b8' : '#0f172a', margin: 0, textDecoration: task.status === 'Completed' ? 'line-through' : 'none' }}>{task.title}</h3>
                    <p style={{ color: '#64748b', fontSize: '12px', margin: 0 }}>{task.course} • Due: {task.deadline}</p>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                  <span style={{ background: task.priority === 'High' ? '#fee2e2' : task.priority === 'Medium' ? '#fef3c7' : '#dcfce7', color: task.priority === 'High' ? '#ef4444' : task.priority === 'Medium' ? '#d97706' : '#16a34a', padding: '4px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: '600' }}>{task.priority}</span>
                  <button onClick={() => handleDelete(task._id)} style={{ color: '#ef4444', background: 'transparent', border: 'none', cursor: 'pointer', fontSize: '18px', transition: 'all 0.2s' }}
                    onMouseEnter={(e) => { e.currentTarget.style.color = '#b91c1c'; e.currentTarget.style.transform = 'scale(1.2)'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.color = '#ef4444'; e.currentTarget.style.transform = 'scale(1)'; }}
                  >
                    <FiTrash2 />
                  </button>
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

          <Link to="/calendar" style={{ background: 'white', padding: '20px', borderRadius: '16px', border: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', gap: '15px', textDecoration: 'none', color: 'inherit', transition: 'all 0.2s' }}
            onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 8px 20px rgba(0,0,0,0.06)'; e.currentTarget.style.borderColor = '#0d9488'; }}
            onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.borderColor = '#e2e8f0'; }}
          >
            <div style={{ background: '#f0fdfa', padding: '12px', borderRadius: '10px', color: '#0d9488', fontSize: '20px' }}><FiCalendar /></div>
            <div><h3 style={{ fontSize: '15px', fontWeight: '600', margin: 0 }}>View Calendar</h3><p style={{ fontSize: '12px', color: '#64748b', margin: 0 }}>See deadlines</p></div>
          </Link>

          <Link to="/focus" style={{ background: 'white', padding: '20px', borderRadius: '16px', border: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', gap: '15px', textDecoration: 'none', color: 'inherit', transition: 'all 0.2s' }}
            onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 8px 20px rgba(0,0,0,0.06)'; e.currentTarget.style.borderColor = '#3b82f6'; }}
            onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.borderColor = '#e2e8f0'; }}
          >
            <div style={{ background: '#dbeafe', padding: '12px', borderRadius: '10px', color: '#3b82f6', fontSize: '20px' }}><FiClock /></div>
            <div><h3 style={{ fontSize: '15px', fontWeight: '600', margin: 0 }}>Start Focus Mode</h3><p style={{ fontSize: '12px', color: '#64748b', margin: 0 }}>Pomodoro timer</p></div>
          </Link>
        </div>
      </div>

      {/* Add Assignment Modal */}
      {showModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(15, 23, 42, 0.6)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 9999, padding: '20px' }}>
          <div style={{ background: 'white', padding: '30px', borderRadius: '16px', width: '100%', maxWidth: '420px' }}>
            <h2 style={{ fontSize: '20px', fontWeight: '700', marginBottom: '20px', color: '#0f172a' }}>Add New Assignment</h2>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#475569', marginBottom: '5px' }}>Task Title</label>
                <input required type="text" placeholder="e.g. Research Paper" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} style={{ width: '100%', padding: '12px', border: '1px solid #e2e8f0', borderRadius: '8px', outline: 'none' }} />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#475569', marginBottom: '5px' }}>Course</label>
                <input required type="text" placeholder="e.g. CS301" value={formData.course} onChange={(e) => setFormData({ ...formData, course: e.target.value })} style={{ width: '100%', padding: '12px', border: '1px solid #e2e8f0', borderRadius: '8px', outline: 'none' }} />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#475569', marginBottom: '5px' }}>Due Date</label>
                <input required type="date" value={formData.dueDate} onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })} style={{ width: '100%', padding: '12px', border: '1px solid #e2e8f0', borderRadius: '8px', outline: 'none' }} />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#475569', marginBottom: '5px' }}>Priority</label>
                <select value={formData.priority} onChange={(e) => setFormData({ ...formData, priority: e.target.value })} style={{ width: '100%', padding: '12px', border: '1px solid #e2e8f0', borderRadius: '8px', outline: 'none' }}>
                  <option value="High">High</option><option value="Medium">Medium</option><option value="Low">Low</option>
                </select>
              </div>
              <div style={{ display: 'flex', gap: '10px', marginTop: '15px' }}>
                <button type="submit" 
                  onMouseEnter={() => setHoverSave(true)} onMouseLeave={() => setHoverSave(false)}
                  style={{ flex: 1, padding: '12px', border: 'none', borderRadius: '8px', fontWeight: '600', cursor: 'pointer', background: hoverSave ? '#0f766e' : '#0d9488', color: 'white', transition: 'all 0.2s', transform: hoverSave ? 'translateY(-2px)' : 'translateY(0)' }}>
                  Save
                </button>
                <button type="button" onClick={() => setShowModal(false)}
                  onMouseEnter={() => setHoverCancel(true)} onMouseLeave={() => setHoverCancel(false)}
                  style={{ flex: 1, padding: '12px', border: 'none', borderRadius: '8px', fontWeight: '600', cursor: 'pointer', background: hoverCancel ? '#cbd5e1' : '#e2e8f0', color: '#1e293b', transition: 'all 0.2s', transform: hoverCancel ? 'translateY(-2px)' : 'translateY(0)' }}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}