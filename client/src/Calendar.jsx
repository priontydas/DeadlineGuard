import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';

export default function Calendar() {
  const today = new Date();
  const [currentDate, setCurrentDate] = useState(new Date(today.getFullYear(), today.getMonth(), 1));
  const [selectedDate, setSelectedDate] = useState(today.getDate());

  // Static assignments (future e backend theke ashbe)
  const allDeadlines = [
    { date: 28, month: 0, year: 2025, title: 'Research Paper: AI', course: 'CS301', priority: 'High', color: '#ef4444' },
    { date: 3, month: 1, year: 2026, title: 'Lab Report 4', course: 'CHEM201', priority: 'Medium', color: '#f59e0b' },
    { date: 4, month: 1, year: 2026, title: 'Essay: Modernism', course: 'ENG202', priority: 'Medium', color: '#0d9488' },
    { date: 6, month: 1, year: 2026, title: 'Problem Set 5', course: 'MATH221', priority: 'High', color: '#ef4444' },
  ];

  const currentYear = currentDate.getFullYear();
  const currentMonth = currentDate.getMonth();
  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay();

  const handlePrevMonth = () => setCurrentDate(new Date(currentYear, currentMonth - 1, 1));
  const handleNextMonth = () => setCurrentDate(new Date(currentYear, currentMonth + 1, 1));

  const selectedDateAssignments = allDeadlines.filter(d => 
    d.date === selectedDate && d.month === currentMonth && d.year === currentYear
  );

  const handleDateClick = (day) => {
    setSelectedDate(day);
    const task = allDeadlines.find(d => d.date === day && d.month === currentMonth && d.year === currentYear);
    if (task) {
      toast.success(`📅 "${task.title}" due on ${monthNames[currentMonth]} ${day}!`, { duration: 3000 });
    } else {
      toast.error(`No assignments on ${monthNames[currentMonth]} ${day}`, { duration: 2000 });
    }
  };

  const isToday = (day) => {
    return day === today.getDate() && currentMonth === today.getMonth() && currentYear === today.getFullYear();
  };

  return (
    <div style={{ color: '#1e293b' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '25px' }}>
        <div>
          <h1 style={{ fontSize: '28px', fontWeight: '700', color: '#0f172a' }}>Calendar 📅</h1>
          <p style={{ color: '#64748b', marginTop: '4px' }}>Track your deadlines and stay organized.</p>
        </div>
      </div>

      <div className="calendar-grid">
        <div style={{ background: 'white', padding: '25px', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h2 style={{ fontSize: '20px', fontWeight: '700' }}>{monthNames[currentMonth]} {currentYear}</h2>
            <div style={{ display: 'flex', gap: '10px' }}>
              <button onClick={handlePrevMonth} style={{ background: '#f1f5f9', border: 'none', padding: '8px', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center' }}><FiChevronLeft /></button>
              <button onClick={handleNextMonth} style={{ background: '#f1f5f9', border: 'none', padding: '8px', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center' }}><FiChevronRight /></button>
            </div>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '5px', textAlign: 'center' }}>
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
              <div key={day} style={{ fontSize: '11px', fontWeight: '600', color: '#94a3b8', paddingBottom: '10px' }}>{day}</div>
            ))}
            
            {/* Empty days for first week */}
            {Array.from({ length: firstDayOfMonth }).map((_, i) => (
              <div key={`empty-${i}`}></div>
            ))}

            {Array.from({ length: daysInMonth }, (_, i) => i + 1).map(day => {
              const hasDeadline = allDeadlines.some(d => d.date === day && d.month === currentMonth && d.year === currentYear);
              return (
                <div 
                  key={day} 
                  onClick={() => handleDateClick(day)}
                  style={{ 
                    padding: '10px 0', borderRadius: '8px', 
                    background: day === selectedDate ? '#0d9488' : hasDeadline ? '#ccfbf1' : isToday(day) ? '#f1f5f9' : 'transparent',
                    color: day === selectedDate ? 'white' : hasDeadline ? '#0d9488' : '#334155',
                    fontWeight: day === selectedDate || hasDeadline || isToday(day) ? '600' : '400',
                    cursor: 'pointer', position: 'relative', transition: 'all 0.2s', fontSize: '13px',
                    border: isToday(day) && day !== selectedDate ? '1px solid #0d9488' : '1px solid transparent'
                  }}
                >
                  {day}
                  {hasDeadline && <div style={{ position: 'absolute', bottom: '5px', left: '50%', transform: 'translateX(-50%)', width: '5px', height: '5px', borderRadius: '50%', background: day === selectedDate ? 'white' : '#0d9488' }}></div>}
                </div>
              );
            })}
          </div>
        </div>

        <div style={{ background: 'white', padding: '25px', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
          <h3 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '20px' }}>
            📌 {monthNames[currentMonth]} {selectedDate} Deadlines
          </h3>
          {selectedDateAssignments.length === 0 ? (
            <p style={{ color: '#94a3b8', fontSize: '14px', textAlign: 'center', padding: '20px 0' }}>
              No assignments on this date.
            </p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              {selectedDateAssignments.map((d, i) => (
                <div key={i} style={{ display: 'flex', gap: '15px', alignItems: 'center', paddingBottom: '15px', borderBottom: i !== selectedDateAssignments.length - 1 ? '1px solid #f1f5f9' : 'none' }}>
                  <div style={{ background: '#f8fafc', padding: '10px', borderRadius: '10px', textAlign: 'center', minWidth: '60px', border: '1px solid #e2e8f0' }}>
                    <div style={{ fontSize: '11px', color: d.color, fontWeight: '700', textTransform: 'uppercase' }}>{monthNames[d.month].slice(0, 3)}</div>
                    <div style={{ fontSize: '20px', fontWeight: '800', color: '#0f172a' }}>{d.date}</div>
                  </div>
                  <div>
                    <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#0f172a', marginBottom: '4px' }}>{d.title}</h4>
                    <p style={{ fontSize: '12px', color: '#64748b' }}>{d.course} • {d.priority}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}