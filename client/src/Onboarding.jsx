import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Onboarding() {
  const [university, setUniversity] = useState('');
  const [department, setDepartment] = useState('');
  const [semester, setSemester] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');

    if (!token) {
      navigate('/login');
      return;
    }

    try {
      const response = await fetch('http://localhost:5000/api/auth/update-profile', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ university, department, semester })
      });

      const data = await response.json();

      if (response.ok) {
        // LocalStorage update koro jate dashboard e notun data dekha jay
        const user = JSON.parse(localStorage.getItem('user'));
        if (user) {
          user.university = university;
          user.department = department;
          user.semester = semester;
          localStorage.setItem('user', JSON.stringify(user));
        }
        navigate('/dashboard');
      } else {
        setError(data.message || "Something went wrong!");
      }
    } catch (err) {
      console.log(err);
      setError("Server error. Please try again.");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-box" style={{ maxWidth: '500px' }}>
        <h2 className="auth-title">Tell us about yourself 🎓</h2>
        <p style={{ color: '#94A3B8', textAlign: 'center', marginBottom: '20px' }}>
          This helps us personalize your workspace.
        </p>

        {/* Error message dekhanor jonno */}
        {error && <p className="auth-error">{error}</p>}

        <form onSubmit={handleSubmit} className="auth-form">
          <label className="auth-label">University Name</label>
          <input 
            type="text" 
            value={university} 
            onChange={(e) => setUniversity(e.target.value)} 
            className="auth-input" 
            placeholder="e.g. Metropolitan University" 
            required 
          />

          <label className="auth-label">Department</label>
          <input 
            type="text" 
            value={department} 
            onChange={(e) => setDepartment(e.target.value)} 
            className="auth-input" 
            placeholder="e.g. CSE" 
            required 
          />

          <label className="auth-label">Current Semester</label>
          <select 
            value={semester} 
            onChange={(e) => setSemester(e.target.value)} 
            className="auth-input" 
            required
          >
            <option value="">Select Semester</option>
            <option value="1st">1st Semester</option>
            <option value="2nd">2nd Semester</option>
            <option value="3rd">3rd Semester</option>
            <option value="4th">4th Semester</option>
            <option value="5th">5th Semester</option>
            <option value="6th">6th Semester</option>
            <option value="7th">7th Semester</option>
            <option value="8th">8th Semester</option>
          </select>
          
          <button type="submit" className="btn-primary auth-btn" style={{ marginTop: '15px' }}>
            Continue to Dashboard
          </button>
        </form>
      </div>
    </div>
  );
}