import { useState, useEffect } from 'react';
import Navbar from './Navbar';
import Sidebar from './Sidebar';

export default function Attendance() {
  const [records, setRecords] = useState([]);
  const [courseName, setCourseName] = useState('');
  const [totalClasses, setTotalClasses] = useState('');
  const [attendedClasses, setAttendedClasses] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem('token');
  const navigate = useNavigate(); // Import korte hobe

  const fetchRecords = async () => {
    const res = await fetch('http://localhost:5000/api/attendance', {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    if (res.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      navigate('/login');
      return;
    }
    const data = await res.json();
    setRecords(Array.isArray(data) ? data : []);
    setLoading(false);
  };

  useEffect(() => { fetchRecords(); }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    await fetch('http://localhost:5000/api/attendance', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
      body: JSON.stringify({ courseName, totalClasses: Number(totalClasses), attendedClasses: Number(attendedClasses) })
    });
    setCourseName(''); setTotalClasses(''); setAttendedClasses('');
    setShowForm(false);
    fetchRecords();
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this record?")) return;
    await fetch(`http://localhost:5000/api/attendance/${id}`, {
      method: 'DELETE', headers: { 'Authorization': `Bearer ${token}` }
    });
    fetchRecords();
  };

  return (
    <div className="dashboard-wrapper">
      <Navbar />
      <div className="dashboard-layout">
        <Sidebar />
        <main className="dashboard-content">
          <div className="dashboard-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <h1>Attendance Tracker 🗓️</h1>
              <p>Track your class attendance like a Notion database.</p>
            </div>
            <button className="btn-primary" onClick={() => setShowForm(!showForm)}>
              {showForm ? 'Close' : '+ Add Record'}
            </button>
          </div>

          {showForm && (
            <div className="dashboard-tasks-section" style={{ marginBottom: '20px' }}>
              <form onSubmit={handleAdd} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '15px', alignItems: 'end' }}>
                <div><label className="auth-label">Course Name</label><input type="text" className="auth-input" value={courseName} onChange={(e) => setCourseName(e.target.value)} required /></div>
                <div><label className="auth-label">Total Classes</label><input type="number" className="auth-input" value={totalClasses} onChange={(e) => setTotalClasses(e.target.value)} required /></div>
                <div><label className="auth-label">Attended</label><input type="number" className="auth-input" value={attendedClasses} onChange={(e) => setAttendedClasses(e.target.value)} required /></div>
                <div style={{ gridColumn: 'span 3', textAlign: 'right' }}><button type="submit" className="btn-primary">Save Record</button></div>
              </form>
            </div>
          )}

          <div className="dashboard-tasks-section" style={{ overflowX: 'auto' }}>
            {loading ? <p>Loading...</p> : records.length === 0 ? (
              <div className="empty-state">
                <div style={{ fontSize: '40px', marginBottom: '10px' }}>🗓️</div>
                <h4>No attendance records yet</h4>
                <p>Click "+ Add Record" to start tracking.</p>
              </div>
            ) : (
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--border-color)', color: '#94A3B8' }}>
                    <th style={{ padding: '15px' }}>Course Name</th>
                    <th style={{ padding: '15px' }}>Total Classes</th>
                    <th style={{ padding: '15px' }}>Attended</th>
                    <th style={{ padding: '15px' }}>Percentage</th>
                    <th style={{ padding: '15px' }}>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {records.map(record => {
                    const percentage = ((record.attendedClasses / record.totalClasses) * 100).toFixed(1);
                    return (
                      <tr key={record._id} style={{ borderBottom: '1px solid var(--border-color)', color: 'var(--text-main)' }}>
                        <td style={{ padding: '15px', fontWeight: 'bold' }}>{record.courseName}</td>
                        <td style={{ padding: '15px' }}>{record.totalClasses}</td>
                        <td style={{ padding: '15px' }}>{record.attendedClasses}</td>
                        <td style={{ padding: '15px' }}>
                          <span style={{ background: percentage >= 75 ? 'rgba(16, 185, 129, 0.2)' : 'rgba(239, 68, 68, 0.2)', color: percentage >= 75 ? '#10B981' : '#EF4444', padding: '5px 10px', borderRadius: '15px', fontWeight: 'bold' }}>
                            {percentage}%
                          </span>
                        </td>
                        <td style={{ padding: '15px' }}>
                          <button onClick={() => handleDelete(record._id)} style={{ background: 'none', border: 'none', color: '#EF4444', cursor: 'pointer' }}>🗑️</button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}