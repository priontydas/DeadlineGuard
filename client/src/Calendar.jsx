import React, { useState, useEffect } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';

const API_URL = 'http://127.0.0.1:5000/api/assignments';

export default function Calendar() {
  const today = new Date();
  const currentMonth = today.getMonth();
  const currentYear = today.getFullYear();
  const todayDate = today.getDate();
  
  const [selectedDate, setSelectedDate] = useState(todayDate);
  const [assignments, setAssignments] = useState([]);

  useEffect(() => {
    fetchAssignments();
  }, []);

  const fetchAssignments = async () => {
    try {
      const res = await axios.get(API_URL);
      setAssignments(res.data);
    } catch (err) {
      console.error('Fetch error:', err);
    }
  };

  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const currentMonthName = monthNames[currentMonth];
  const shortMonthName = currentMonthName.substring(0, 3);

  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay();

  // Check if a date has a deadline (from MongoDB dueDate)
  const hasDeadlineOnDate = (day) => {
    const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return assignments.some(a => a.dueDate === dateStr);
  };

  // Get assignments for selected date
  const getAssignmentsForDate = (day) => {
    const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return assignments.filter(a => a.dueDate === dateStr);
  };

  const selectedDateAssignments = getAssignmentsForDate(selectedDate);

  const handleDateClick = (day) => {
    setSelectedDate(day);
    const tasks = getAssignmentsForDate(day);
    if (tasks.length > 0) {
      toast.success(`📅 ${tasks.length} assignment(s) due on ${shortMonthName} ${day}!`, { duration: 3000 });
    } else {
      toast(`No assignments on ${shortMonthName} ${day}`, { icon: '📅', duration: 2000 });
    }
  };

  return (
    <div style={{ color: '#1e293b' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '25px' }}>
        <div>
          <h1 style={{ fontSize: '28px', fontWeight: '700', color: '#0f172a' }}>Calendar 📅</h1>
          <p style={{ color: '#64748b', marginTop: '4px' }}>Track your deadlines and stay organized.</p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '20px' }}>
        {/* Main Calendar */}
        <div style={{ background: 'white', padding: '25px', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
            <h2 style={{ fontSize: '20px', fontWeight: '700' }}>{currentMonthName} {currentYear}</h2>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '5px', textAlign: 'center' }}>
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
              <div key={day} style={{ fontSize: '11px', fontWeight: '600', color: '#94a3b8', paddingBottom: '10px' }}>{day}</div>
            ))}
            
            {Array.from({ length: firstDayOfMonth }).map((_, i) => <div key={`empty-${i}`}></div>)}
            
            {Array.from({ length: daysInMonth }, (_, i) => i + 1).map(day => {
              const hasDeadline = hasDeadlineOnDate(day);
              const isTodayDate = day === todayDate;
              const isSelected = day === selectedDate;
              
              let bgColor = 'transparent';
              let textColor = '#334155';
              let borderColor = 'transparent';
              
              if (isTodayDate) {
                bgColor = '#0d9488';
                textColor = 'white';
              } else if (hasDeadline) {
                bgColor = '#fee2e2';
                textColor = '#ef4444';
                borderColor = '#ef4444';
              } else if (isSelected) {
                bgColor = '#f0fdfa';
                textColor = '#0d9488';
                borderColor = '#0d9488';
              }
              
              return (
                <div 
                  key={day} 
                  onClick={() => handleDateClick(day)}
                  style={{ 
                    padding: '12px 0', 
                    borderRadius: '8px', 
                    background: bgColor,
                    color: textColor,
                    fontWeight: (isTodayDate || hasDeadline) ? '700' : '400',
                    cursor: 'pointer', 
                    position: 'relative', 
                    transition: 'all 0.2s', 
                    fontSize: '13px',
                    border: `2px solid ${borderColor}`,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    minHeight: '42px'
                  }}
                >
                  {day}
                  {hasDeadline && !isTodayDate && (
                    <div style={{ 
                      position: 'absolute', bottom: '4px', 
                      width: '6px', height: '6px', borderRadius: '50%', background: '#ef4444' 
                    }}></div>
                  )}
                </div>
              );
            })}
          </div>
          
          {/* Legend */}
          <div style={{ display: 'flex', gap: '25px', marginTop: '25px', paddingTop: '20px', borderTop: '1px solid #f1f5f9' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: '#475569' }}>
              <div style={{ width: '14px', height: '14px', background: '#0d9488', borderRadius: '4px' }}></div> Today
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: '#475569' }}>
              <div style={{ width: '14px', height: '14px', background: '#fee2e2', borderRadius: '4px', border: '1px solid #ef4444' }}></div> Deadline
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: '#475569' }}>
              <div style={{ width: '14px', height: '14px', background: '#f0fdfa', borderRadius: '4px', border: '1px solid #0d9488' }}></div> Selected
            </div>
          </div>
        </div>

        {/* Selected Date Assignments */}
        <div style={{ background: 'white', padding: '25px', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
          <h3 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '20px' }}>
            📌 {shortMonthName} {selectedDate} Deadlines
          </h3>
          {selectedDateAssignments.length === 0 ? (
            <p style={{ color: '#94a3b8', fontSize: '14px', textAlign: 'center', padding: '20px 0' }}>
              No assignments on this date.
            </p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              {selectedDateAssignments.map((task) => (
                <div key={task._id} style={{ display: 'flex', gap: '15px', alignItems: 'center', padding: '12px', background: '#f8fafc', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
                  <div style={{ background: 'white', padding: '8px', borderRadius: '8px', textAlign: 'center', minWidth: '50px', border: '1px solid #e2e8f0' }}>
                    <div style={{ fontSize: '10px', color: '#0d9488', fontWeight: '700' }}>{shortMonthName}</div>
                    <div style={{ fontSize: '18px', fontWeight: '800', color: '#0f172a' }}>{selectedDate}</div>
                  </div>
                  <div>
                    <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#0f172a', marginBottom: '4px' }}>{task.title}</h4>
                    <p style={{ fontSize: '12px', color: '#64748b' }}>{task.course} • <span style={{ color: task.priority === 'High' ? '#ef4444' : task.priority === 'Medium' ? '#d97706' : '#16a34a', fontWeight: '600' }}>{task.priority}</span></p>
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