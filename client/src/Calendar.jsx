import React, { useState } from 'react';
import toast from 'react-hot-toast';

export default function Calendar() {
  const today = new Date();
  const currentMonth = today.getMonth(); // 0 = Jan, 11 = Dec
  const currentYear = today.getFullYear();
  const todayDate = today.getDate();
  
  const [selectedDate, setSelectedDate] = useState(todayDate);

  // Dummy deadlines (Ekhane MongoDB theke data ashbe)
  const deadlines = [
    { date: 3, month: 'Jan', title: 'Research Paper: AI', course: 'CS301', priority: 'High', color: '#ef4444' },
    { date: 5, month: 'Jan', title: 'Lab Report 4', course: 'CHEM201', priority: 'Medium', color: '#f59e0b' },
    { date: 10, month: 'Jan', title: 'Essay: Modernism', course: 'ENG202', priority: 'Medium', color: '#0d9488' },
    { date: 15, month: 'Jan', title: 'Problem Set 5', course: 'MATH221', priority: 'High', color: '#ef4444' },
    { date: 20, month: 'Jan', title: 'Group Presentation', course: 'BUS150', priority: 'Low', color: '#10b981' },
  ];

  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const currentMonthName = monthNames[currentMonth];
  const shortMonthName = currentMonthName.substring(0, 3);

  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay();

  // Selected date er assignment
  const selectedDateAssignments = deadlines.filter(d => d.date === selectedDate && d.month === shortMonthName);

  // Date click handler
  const handleDateClick = (day) => {
    setSelectedDate(day);
    const hasDeadline = deadlines.some(d => d.date === day && d.month === shortMonthName);
    
    if (hasDeadline) {
      const task = deadlines.find(d => d.date === day && d.month === shortMonthName);
      toast.success(`📅 "${task.title}" due on ${shortMonthName} ${day}!`, { duration: 3000 });
    } else {
      toast.error(`No assignments on ${shortMonthName} ${day}`, { duration: 2000 });
    }
  };

  const isToday = (day) => day === todayDate;

  return (
    <div style={{ color: '#1e293b' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '25px' }}>
        <div>
          <h1 style={{ fontSize: '28px', fontWeight: '700', color: '#0f172a' }}>Calendar 📅</h1>
          <p style={{ color: '#64748b', marginTop: '4px' }}>Track your deadlines and stay organized.</p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '20px' }}>
        
        {/* Main Calendar View */}
        <div style={{ background: 'white', padding: '25px', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
            <h2 style={{ fontSize: '20px', fontWeight: '700' }}>{currentMonthName} {currentYear}</h2>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '5px', textAlign: 'center' }}>
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
              <div key={day} style={{ fontSize: '11px', fontWeight: '600', color: '#94a3b8', paddingBottom: '10px' }}>{day}</div>
            ))}
            
            {/* Empty slots for first day */}
            {Array.from({ length: firstDayOfMonth }).map((_, i) => (
              <div key={`empty-${i}`}></div>
            ))}
            
            {/* Days in month */}
            {Array.from({ length: daysInMonth }, (_, i) => i + 1).map(day => {
              const hasDeadline = deadlines.some(d => d.date === day && d.month === shortMonthName);
              const isSelected = day === selectedDate;
              const isTodayDate = isToday(day);
              
              // Color logic: Today = Teal, Deadline = Red, Selected = Dark Teal
              let bgColor = 'transparent';
              let textColor = '#334155';
              let dotColor = 'transparent';
              
              if (isTodayDate) {
                bgColor = '#0d9488';
                textColor = 'white';
              } else if (hasDeadline) {
                bgColor = '#fee2e2';
                textColor = '#ef4444';
                dotColor = '#ef4444';
              } else if (isSelected) {
                bgColor = '#f0fdfa';
                textColor = '#0d9488';
              }
              
              return (
                <div 
                  key={day} 
                  onClick={() => handleDateClick(day)}
                  style={{ 
                    padding: '10px 0', 
                    borderRadius: '8px', 
                    background: bgColor,
                    color: textColor,
                    fontWeight: isTodayDate || hasDeadline ? '700' : '400',
                    cursor: 'pointer', 
                    position: 'relative', 
                    transition: 'all 0.2s', 
                    fontSize: '13px',
                    border: isSelected && !isTodayDate ? '2px solid #0d9488' : '2px solid transparent'
                  }}
                >
                  {day}
                  {hasDeadline && !isTodayDate && (
                    <div style={{ 
                      position: 'absolute', bottom: '5px', left: '50%', transform: 'translateX(-50%)', 
                      width: '5px', height: '5px', borderRadius: '50%', background: dotColor 
                    }}></div>
                  )}
                  {isTodayDate && (
                    <div style={{ 
                      position: 'absolute', bottom: '5px', left: '50%', transform: 'translateX(-50%)', 
                      width: '5px', height: '5px', borderRadius: '50%', background: 'white' 
                    }}></div>
                  )}
                </div>
              );
            })}
          </div>
          
          {/* Legend */}
          <div style={{ display: 'flex', gap: '20px', marginTop: '20px', paddingTop: '15px', borderTop: '1px solid #f1f5f9' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: '#64748b' }}>
              <div style={{ width: '12px', height: '12px', background: '#0d9488', borderRadius: '3px' }}></div> Today
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: '#64748b' }}>
              <div style={{ width: '12px', height: '12px', background: '#fee2e2', borderRadius: '3px', border: '1px solid #ef4444' }}></div> Deadline
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: '#64748b' }}>
              <div style={{ width: '12px', height: '12px', background: '#f0fdfa', borderRadius: '3px', border: '1px solid #0d9488' }}></div> Selected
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
              {selectedDateAssignments.map((d, i) => (
                <div key={i} style={{ display: 'flex', gap: '15px', alignItems: 'center', paddingBottom: '15px', borderBottom: i !== selectedDateAssignments.length - 1 ? '1px solid #f1f5f9' : 'none' }}>
                  <div style={{ background: '#f8fafc', padding: '10px', borderRadius: '10px', textAlign: 'center', minWidth: '60px', border: '1px solid #e2e8f0' }}>
                    <div style={{ fontSize: '11px', color: d.color, fontWeight: '700', textTransform: 'uppercase' }}>{d.month}</div>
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