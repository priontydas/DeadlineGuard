import React, { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { FiPlus, FiTrash2, FiUploadCloud } from 'react-icons/fi';
import axios from 'axios';

export default function Notes() {
  const [notes, setNotes] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ title: '', file: null });
  const [fileName, setFileName] = useState('');
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem('token');

  const fetchNotes = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/notes', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      setNotes(res.data);
      setLoading(false);
    } catch (err) {
      console.log(err);
      setLoading(false);
    }
  };

  useEffect(() => { fetchNotes(); }, []);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData({ ...formData, file });
      setFileName(file.name);
    }
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!formData.title) return toast.error('Title is required');
    if (!formData.file) return toast.error('Please select a file');

    const data = new FormData();
    data.append('title', formData.title);
    data.append('file', formData.file);

    try {
      await axios.post('http://localhost:5000/api/notes', data, {
        headers: { 
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'multipart/form-data'
        }
      });
      toast.success('Note uploaded successfully!');
      setShowForm(false);
      setFormData({ title: '', file: null });
      setFileName('');
      fetchNotes();
    } catch (err) {
      toast.error('Failed to upload note');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this note?')) return;
    try {
      await axios.delete(`http://localhost:5000/api/notes/${id}`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      toast.success('Note deleted!');
      fetchNotes();
    } catch (err) {
      toast.error('Failed to delete');
    }
  };

  return (
    <div className="page-container" style={{ maxWidth: '1000px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <div>
          <h1 className="page-title" style={{ marginBottom: '5px' }}>Study Notes 📓</h1>
          <p className="page-subtitle" style={{ marginBottom: 0 }}>Upload and share your study materials.</p>
        </div>
        <button onClick={() => setShowForm(!showForm)} className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 20px' }}>
          <FiPlus /> Add Note
        </button>
      </div>

      {showForm && (
        <div style={{ background: 'white', padding: '25px', borderRadius: '16px', border: '1px solid #e2e8f0', marginBottom: '30px' }}>
          <form onSubmit={handleAdd} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <input required type="text" placeholder="Note Title" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} style={{ padding: '12px', border: '1px solid #e2e8f0', borderRadius: '8px' }} />
            
            <div style={{ border: '2px dashed #cbd5e1', borderRadius: '12px', padding: '20px', textAlign: 'center', position: 'relative', background: '#f8fafc' }}>
              <input type="file" accept=".pdf,.png,.jpg,.jpeg" onChange={handleFileChange} style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', opacity: 0, cursor: 'pointer' }} />
              <FiUploadCloud style={{ fontSize: '30px', color: '#0d9488', marginBottom: '10px' }} />
              <p style={{ fontSize: '14px', color: '#475569', fontWeight: '600' }}>{fileName || 'Click to upload file (PDF, PNG, JPG)'}</p>
            </div>

            <button type="submit" className="btn-primary" style={{ padding: '12px' }}>Upload Note</button>
          </form>
        </div>
      )}

      {loading ? <p>Loading...</p> : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' }}>
          {notes.map(note => (
            <div key={note._id} className="course-card" style={{ padding: '20px', display: 'flex', flexDirection: 'column' }}>
              <h3 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '10px' }}>{note.title}</h3>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto' }}>
                <a href={`http://localhost:5000${note.fileUrl}`} target="_blank" rel="noreferrer" style={{ color: '#0d9488', fontSize: '14px', fontWeight: '600', textDecoration: 'underline' }}>
                  {note.fileName}
                </a>
                <button onClick={() => handleDelete(note._id)} style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: '#ef4444' }}><FiTrash2 /></button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}