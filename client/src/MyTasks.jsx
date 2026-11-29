import React, { useState, useEffect } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { FiPlus, FiTrash2, FiCheckCircle, FiCircle } from 'react-icons/fi';

export default function MyTasks() {
  const [tasks, setTasks] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    title: '', course: '', deadline: '', priority: 'Medium'
  });
  const [hoverAdd, setHoverAdd] = useState(false);
  const [hoverSave, setHoverSave] = useState(false);
  const [hoverCancel, setHoverCancel] = useState(false);
  const token = localStorage.getItem('token');

  // Auto Refresh when page loads
  useEffect(() => {
    fetchTasks();
    
    // Optional: Poll every 5 seconds for real-time updates
    const interval = setInterval(fetchTasks, 5000);
    return () => clearInterval(interval);
  }, []);

  const fetchTasks = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/assignments', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      setTasks(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/assignments', formData, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      toast.success('Assignment Added! 🎉');
      setShowForm(false);
      setFormData({ title: '', course: '', deadline: '', priority: 'Medium' });
      fetchTasks();
    } catch (err) {
      toast.error('Failed to add assignment 😢');
    }
  };

  // Toggle Complete
  const handleToggleComplete = async (id) => {
    try {
      await axios.patch(`http://localhost:5000/api/assignments/${id}/toggle`, {}, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      toast.success('Status updated! ✅');
      fetchTasks();
    } catch (err) {
      toast.error('Failed to update status');
    }
  };

  // Delete Task
  const handleDelete = async (id) => {
    if (!window.confirm('Delete this assignment?')) return;
    try {
      await axios.delete(`http://localhost:5000/api/assignments/${id}`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      toast.success('Deleted!');
      fetchTasks();
    } catch (err) {
      toast.error('Failed to delete');
    }
  };

  return (
    <div style={{ color: '#1e293b' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '25px' }}>
        <h1 style={{ fontSize: '28px', fontWeight: '700', color: '#0f172a' }}>My Assignments 📝</h1>
        <button 
          onClick={() => setShowForm(true)} 
          onMouseEnter={() => setHoverAdd(true)}
          onMouseLeave={() => setHoverAdd(false)}
          style={{ 
            background: hoverAdd ? '#6d28d9' : '#7c3aed', 
            color: 'white', 
            border: 'none', 
            padding: '10px 20px', 
            borderRadius: '8px', 
            cursor: 'pointer', 
            fontWeight: '600',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            transition: 'all 0.2s',
            transform: hoverAdd ? 'translateY(-2px)' : 'translateY(0)',
            boxShadow: hoverAdd ? '0 4px 12px rgba(124, 58, 237, 0.3)' : 'none'
          }}
        >
          <FiPlus /> Add New Task
        </button>
      </div>

      {/* Add Task Modal */}
      {showForm && (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 9999 }}>
          <div style={{ background: 'white', padding: '30px', borderRadius: '16px', width: '400px' }}>
            <h2 style={{ fontSize: '20px', fontWeight: '700', marginBottom: '20px' }}>Add New Assignment</h2>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              <input required type="text" placeholder="Task Title" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} style={{ padding: '10px', border: '1px solid #e2e8f0', borderRadius: '8px', outline: 'none' }} />
              <input required type="text" placeholder="Course (e.g., CS301)" value={formData.course} onChange={(e) => setFormData({ ...formData, course: e.target.value })} style={{ padding: '10px', border: '1px solid #e2e8f0', borderRadius: '8px', outline: 'none' }} />
              <input required type="date" value={formData.deadline} onChange={(e) => setFormData({ ...formData, deadline: e.target.value })} style={{ padding: '10px', border: '1px solid #e2e8f0', borderRadius: '8px', outline: 'none' }} />
              <select value={formData.priority} onChange={(e) => setFormData({ ...formData, priority: e.target.value })} style={{ padding: '10px', border: '1px solid #e2e8f0', borderRadius: '8px', outline: 'none' }}>
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>
              <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
                <button 
                  type="submit" 
                  onMouseEnter={() => setHoverSave(true)}
                  onMouseLeave={() => setHoverSave(false)}
                  style={{ flex: 1, background: hoverSave ? '#6d28d9' : '#7c3aed', color: 'white', padding: '10px', border: 'none', borderRadius: '8px', fontWeight: '600', cursor: 'pointer', transition: 'all 0.2s', transform: hoverSave ? 'translateY(-2px)' : 'translateY(0)' }}
                >
                  Save
                </button>
                <button 
                  type="button" 
                  onClick={() => setShowForm(false)}
                  onMouseEnter={() => setHoverCancel(true)}
                  onMouseLeave={() => setHoverCancel(false)}
                  style={{ flex: 1, background: hoverCancel ? '#cbd5e1' : '#e2e8f0', color: '#1e293b', padding: '10px', border: 'none', borderRadius: '8px', fontWeight: '600', cursor: 'pointer', transition: 'all 0.2s', transform: hoverCancel ? 'translateY(-2px)' : 'translateY(0)' }}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div style={{ background: 'white', borderRadius: '16px', border: '1px solid #e2e8f0', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead style={{ background: '#f8fafc', borderBottom: '1px solid #e2e8f0' }}>
            <tr>
              <th style={{ padding: '15px 20px', color: '#64748b', fontSize: '13px' }}>Status</th>
              <th style={{ padding: '15px 20px', color: '#64748b', fontSize: '13px' }}>Task Name</th>
              <th style={{ padding: '15px 20px', color: '#64748b', fontSize: '13px' }}>Course</th>
              <th style={{ padding: '15px 20px', color: '#64748b', fontSize: '13px' }}>Due Date</th>
              <th style={{ padding: '15px 20px', color: '#64748b', fontSize: '13px' }}>Priority</th>
              <th style={{ padding: '15px 20px', color: '#64748b', fontSize: '13px' }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {tasks.length === 0 ? (
              <tr><td colSpan="6" style={{ padding: '20px', textAlign: 'center', color: '#94a3b8' }}>No assignments yet. Add one!</td></tr>
            ) : (
              tasks.map((task) => (
                <tr 
                  key={task._id} 
                  style={{ borderBottom: '1px solid #f1f5f9', transition: 'all 0.2s' }}
                  onMouseEnter={(e) => { e.currentTarget.style.background = '#f8fafc'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; }}
                >
                  <td style={{ padding: '15px 20px' }}>
                    <button 
                      onClick={() => handleToggleComplete(task._id)} 
                      style={{ background: 'transparent', border: 'none', cursor: 'pointer', fontSize: '20px', transition: 'all 0.2s' }}
                      onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.2)'}
                      onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                    >
                      {task.status === 'Completed' ? <FiCheckCircle style={{ color: '#16a34a' }} /> : <FiCircle style={{ color: '#94a3b8' }} />}
                    </button>
                  </td>
                  <td style={{ padding: '15px 20px', fontWeight: '600', fontSize: '14px', color: task.status === 'Completed' ? '#94a3b8' : '#1e293b', textDecoration: task.status === 'Completed' ? 'line-through' : 'none' }}>{task.title}</td>
                  <td style={{ padding: '15px 20px', color: '#64748b', fontSize: '14px' }}>{task.course}</td>
                  <td style={{ padding: '15px 20px', color: '#64748b', fontSize: '14px' }}>{task.deadline}</td>
                  <td style={{ padding: '15px 20px' }}>
                    <span style={{ background: task.priority === 'High' ? '#fee2e2' : task.priority === 'Medium' ? '#fef3c7' : '#dcfce7', color: task.priority === 'High' ? '#ef4444' : task.priority === 'Medium' ? '#d97706' : '#16a34a', padding: '4px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: '600' }}>{task.priority}</span>
                  </td>
                  <td style={{ padding: '15px 20px' }}>
                    <button 
                      onClick={() => handleDelete(task._id)} 
                      style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: '#ef4444', fontSize: '18px', transition: 'all 0.2s' }}
                      onMouseEnter={(e) => { e.currentTarget.style.color = '#b91c1c'; e.currentTarget.style.transform = 'scale(1.2)'; }}
                      onMouseLeave={(e) => { e.currentTarget.style.color = '#ef4444'; e.currentTarget.style.transform = 'scale(1)'; }}
                    >
                      <FiTrash2 />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}