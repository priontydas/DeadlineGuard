import React, { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { FiMoreVertical, FiEdit2, FiTrash2, FiPlus } from 'react-icons/fi';

export default function Courses() {
  const [activeMenu, setActiveMenu] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [editCourse, setEditCourse] = useState(null);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem('token');

  // Fetch Courses from Backend
  const fetchCourses = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/courses', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await res.json();
      setCourses(Array.isArray(data) ? data : []);
      setLoading(false);
    } catch (err) {
      console.log(err);
      setLoading(false);
    }
  };

  useEffect(() => { fetchCourses(); }, []);

  // Delete Course from Backend
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this course?")) return;
    try {
      await fetch(`http://localhost:5000/api/courses/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      setActiveMenu(null);
      toast.success('Course deleted!');
      fetchCourses();
    } catch (err) {
      toast.error('Failed to delete');
    }
  };

  const handleEdit = (course) => {
    setEditCourse({
      id: course._id,
      name: course.courseName,
      code: course.courseCode,
      teacher: course.instructor || '',
    });
    setShowModal(true);
    setActiveMenu(null);
  };

  // Update Course on Backend
  const handleSaveEdit = async (e) => {
    e.preventDefault();
    try {
      await fetch(`http://localhost:5000/api/courses/${editCourse.id}`, {
        method: 'PUT',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}` 
        },
        body: JSON.stringify({
          courseName: editCourse.name,
          courseCode: editCourse.code,
          instructor: editCourse.teacher
        })
      });
      setShowModal(false);
      toast.success('Course updated!');
      fetchCourses();
    } catch (err) {
      toast.error('Failed to update');
    }
  };

  // Generate random color based on course code
  const getColor = (code) => {
    const colors = ['#0d9488', '#10b981', '#f59e0b', '#3b82f6', '#8b5cf6', '#ec4899'];
    let hash = 0;
    for (const ch of code) hash = (hash * 31 + ch.charCodeAt(0)) >>> 0;
    return colors[hash % colors.length];
  };

  return (
    <div style={{ color: '#1e293b' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '25px' }}>
        <h1 style={{ fontSize: '28px', fontWeight: '700', color: '#0f172a' }}>My Courses 📚</h1>
        <button 
          onClick={() => {
            setEditCourse({ id: null, name: '', code: '', teacher: '' });
            setShowModal(true);
          }}
          style={{ background: '#0d9488', color: 'white', padding: '10px 20px', borderRadius: '8px', border: 'none', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}
        >
          <FiPlus /> Add Course
        </button>
      </div>
      
      {loading ? <p>Loading courses...</p> : courses.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '40px', color: '#94a3b8' }}>
          <div style={{ fontSize: '40px', marginBottom: '10px' }}>📚</div>
          <p>No courses added yet. Click "Add Course" to start.</p>
        </div>
      ) : (
        <div className="courses-grid">
          {courses.map((course) => {
            const color = getColor(course.courseCode);
            return (
              <div key={course._id} className="course-card" style={{ background: 'white', padding: '20px', borderRadius: '16px', border: '1px solid #e2e8f0', transition: 'all 0.2s' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                  <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
                    <div style={{ fontSize: '24px', background: '#f8fafc', padding: '12px', borderRadius: '12px', border: '1px solid #e2e8f0' }}>📚</div>
                    <div>
                      <h3 style={{ fontSize: '16px', fontWeight: '700', margin: 0 }}>{course.courseName}</h3>
                      <p style={{ color: '#64748b', fontSize: '13px', margin: 0 }}>{course.courseCode} • {course.instructor || 'No instructor'}</p>
                    </div>
                  </div>
                  <div style={{ position: 'relative' }}>
                    <button onClick={() => setActiveMenu(activeMenu === course._id ? null : course._id)} style={{ background: 'transparent', border: 'none', cursor: 'pointer', padding: '5px' }}>
                      <FiMoreVertical size={20} color="#64748b" />
                    </button>
                    {activeMenu === course._id && (
                      <div style={{ position: 'absolute', right: 0, top: '30px', background: 'white', border: '1px solid #e2e8f0', borderRadius: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', zIndex: 10, width: '120px' }}>
                        <button onClick={() => handleEdit(course)} style={{ display: 'flex', alignItems: 'center', gap: '8px', width: '100%', padding: '10px', background: 'transparent', border: 'none', cursor: 'pointer', fontSize: '13px' }}><FiEdit2 /> Edit</button>
                        <button onClick={() => handleDelete(course._id)} style={{ display: 'flex', alignItems: 'center', gap: '8px', width: '100%', padding: '10px', background: 'transparent', border: 'none', cursor: 'pointer', fontSize: '13px', color: '#ef4444' }}><FiTrash2 /> Delete</button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Add / Edit Modal */}
      {showModal && editCourse && (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 9999, padding: '20px' }}>
          <div style={{ background: 'white', padding: '30px', borderRadius: '16px', width: '100%', maxWidth: '400px' }}>
            <h2 style={{ fontSize: '20px', fontWeight: '700', marginBottom: '20px' }}>{editCourse.id ? 'Edit Course' : 'Add New Course'}</h2>
            <form onSubmit={handleSaveEdit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              <input required type="text" placeholder="Course Name" value={editCourse.name} onChange={(e) => setEditCourse({ ...editCourse, name: e.target.value })} style={{ padding: '10px', border: '1px solid #e2e8f0', borderRadius: '8px' }} />
              <input required type="text" placeholder="Course Code" value={editCourse.code} onChange={(e) => setEditCourse({ ...editCourse, code: e.target.value })} style={{ padding: '10px', border: '1px solid #e2e8f0', borderRadius: '8px' }} />
              <input type="text" placeholder="Instructor Name" value={editCourse.teacher} onChange={(e) => setEditCourse({ ...editCourse, teacher: e.target.value })} style={{ padding: '10px', border: '1px solid #e2e8f0', borderRadius: '8px' }} />
              <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
                <button type="submit" style={{ flex: 1, background: '#0d9488', color: 'white', padding: '10px', border: 'none', borderRadius: '8px', fontWeight: '600', cursor: 'pointer' }}>Save</button>
                <button type="button" onClick={() => setShowModal(false)} style={{ flex: 1, background: '#e2e8f0', color: '#1e293b', padding: '10px', border: 'none', borderRadius: '8px', fontWeight: '600', cursor: 'pointer' }}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}