import React from 'react';

export default function Analytics() {
  const weeklyData = [
    { day: 'Mon', hours: 3, color: '#0d9488' },
    { day: 'Tue', hours: 5, color: '#0d9488' },
    { day: 'Wed', hours: 2, color: '#f59e0b' },
    { day: 'Thu', hours: 6, color: '#0d9488' },
    { day: 'Fri', hours: 4, color: '#0d9488' },
    { day: 'Sat', hours: 1, color: '#ef4444' },
    { day: 'Sun', hours: 3, color: '#3b82f6' },
  ];

  const maxHours = Math.max(...weeklyData.map(d => d.hours));

  return (
    <div style={{ color: '#1e293b' }}>
      <h1 style={{ fontSize: '28px', fontWeight: '700', color: '#0f172a', marginBottom: '25px' }}>Your Progress 📊</h1>
      
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '20px', marginBottom: '20px' }}>
        {/* Weekly Activity Bar Chart */}
        <div style={{ background: 'white', padding: '25px', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
          <h3 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '30px' }}>Weekly Study Activity</h3>
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', height: '220px', gap: '10px', paddingBottom: '10px', borderBottom: '1px solid #e2e8f0' }}>
            {weeklyData.map((data, i) => (
              <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' }}>
                <span style={{ fontSize: '12px', fontWeight: '600', color: '#475569' }}>{data.hours}h</span>
                <div 
                  style={{ 
                    width: '100%', 
                    height: `${(data.hours / maxHours) * 180}px`, 
                    background: data.color, 
                    borderRadius: '8px 8px 0 0', 
                    transition: 'all 0.3s',
                    cursor: 'pointer'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.opacity = '0.7'}
                  onMouseLeave={(e) => e.currentTarget.style.opacity = '1'}
                ></div>
                <span style={{ fontSize: '12px', color: '#64748b', fontWeight: '600' }}>{data.day}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Overall Completion */}
        <div style={{ background: 'white', padding: '25px', borderRadius: '16px', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <h3 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '20px' }}>Overall Completion</h3>
          <div style={{ width: '140px', height: '140px', borderRadius: '50%', background: 'conic-gradient(#0d9488 75%, #e2e8f0 0)', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <div style={{ width: '100px', height: '100px', borderRadius: '50%', background: 'white', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
              <span style={{ fontSize: '28px', fontWeight: '800', color: '#0f172a' }}>75%</span>
              <span style={{ fontSize: '12px', color: '#64748b' }}>Complete</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}