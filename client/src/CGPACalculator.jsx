import { useState } from 'react';
import Navbar from './Navbar';
import Sidebar from './Sidebar';

export default function CGPACalculator() {
  const [courses, setCourses] = useState([{ name: '', credit: '', grade: '4.00' }]);
  const [cgpa, setCgpa] = useState(null);

  const handleCourseChange = (index, field, value) => {
    const newCourses = [...courses];
    newCourses[index][field] = value;
    setCourses(newCourses);
  };

  const addCourse = () => setCourses([...courses, { name: '', credit: '', grade: '4.00' }]);
  
  const removeCourse = (index) => {
    const newCourses = [...courses];
    newCourses.splice(index, 1);
    setCourses(newCourses);
  };

  const calculateCGPA = () => {
    let totalCredits = 0;
    let totalPoints = 0;

    courses.forEach(course => {
      const credit = parseFloat(course.credit);
      const grade = parseFloat(course.grade);
      if (!isNaN(credit) && !isNaN(grade)) {
        totalCredits += credit;
        totalPoints += (credit * grade);
      }
    });

    if (totalCredits === 0) {
      alert("Please enter valid credits!");
      return;
    }
    const result = (totalPoints / totalCredits).toFixed(2);
    setCgpa(result);
  };

  return (
    <div className="dashboard-wrapper">
      <Navbar />
      <div className="dashboard-layout">
        <Sidebar />
        <main className="dashboard-content">
          <div className="dashboard-header">
            <h1>CGPA Calculator 🎓</h1>
            <p>Calculate your semester GPA easily.</p>
          </div>

          <div className="dashboard-tasks-section" style={{ maxWidth: '800px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 50px', gap: '15px', marginBottom: '15px', color: '#94A3B8', fontWeight: 'bold' }}>
              <div>Course Name</div>
              <div>Credits</div>
              <div>Grade (Out of 4)</div>
              <div></div>
            </div>

            {courses.map((course, index) => (
              <div key={index} style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 50px', gap: '15px', marginBottom: '15px' }}>
                <input type="text" className="auth-input" placeholder="e.g. Data Structures" value={course.name} onChange={(e) => handleCourseChange(index, 'name', e.target.value)} />
                <input type="number" className="auth-input" placeholder="3" value={course.credit} onChange={(e) => handleCourseChange(index, 'credit', e.target.value)} />
                <select className="auth-input" value={course.grade} onChange={(e) => handleCourseChange(index, 'grade', e.target.value)}>
                  <option value="4.00">A+ (4.00)</option>
                  <option value="3.75">A (3.75)</option>
                  <option value="3.50">A- (3.50)</option>
                  <option value="3.25">B+ (3.25)</option>
                  <option value="3.00">B (3.00)</option>
                  <option value="2.75">B- (2.75)</option>
                  <option value="2.50">C+ (2.50)</option>
                  <option value="0.00">F (0.00)</option>
                </select>
                <button onClick={() => removeCourse(index)} style={{ background: 'none', border: 'none', color: '#EF4444', fontSize: '20px', cursor: 'pointer' }}>✖</button>
              </div>
            ))}

            <div style={{ display: 'flex', gap: '20px', marginTop: '20px' }}>
              <button onClick={addCourse} className="btn-secondary">+ Add Course</button>
              <button onClick={calculateCGPA} className="btn-primary">Calculate GPA</button>
            </div>

            {cgpa && (
              <div style={{ marginTop: '30px', padding: '20px', background: 'rgba(16, 185, 129, 0.2)', border: '1px solid #10B981', borderRadius: '8px', textAlign: 'center' }}>
                <h2 style={{ color: '#10B981', margin: 0 }}>Your GPA: {cgpa}</h2>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}