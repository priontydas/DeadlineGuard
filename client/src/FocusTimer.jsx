import React, { useState, useEffect } from 'react';

export default function FocusTimer() {
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    let interval = null;
    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsRunning(false);
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isRunning, timeLeft]);

  const toggleTimer = () => setIsRunning(!isRunning);
  const resetTimer = () => {
    setIsRunning(false);
    setTimeLeft(25 * 60);
  };

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  return (
    <div style={{ color: '#1e293b', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '70vh' }}>
      <h1 style={{ fontSize: '28px', fontWeight: '700', color: '#0f172a', marginBottom: '10px' }}>Focus Mode 🎯</h1>
      <p style={{ color: '#64748b', marginBottom: '40px' }}>Stay on track, meet every deadline.</p>

      <div style={{ background: 'white', padding: '50px', borderRadius: '24px', border: '1px solid #e2e8f0', boxShadow: '0 10px 30px rgba(0,0,0,0.05)', textAlign: 'center' }}>
        <div style={{ fontSize: '80px', fontWeight: '800', color: '#7c3aed', fontFamily: 'monospace', marginBottom: '30px' }}>
          {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
        </div>
        
        <div style={{ display: 'flex', gap: '15px', justifyContent: 'center' }}>
          <button onClick={toggleTimer} style={{ background: isRunning ? '#f59e0b' : '#7c3aed', color: 'white', border: 'none', padding: '15px 40px', borderRadius: '12px', fontSize: '16px', fontWeight: '700', cursor: 'pointer' }}>
            {isRunning ? 'Pause' : 'Start Focus'}
          </button>
          <button onClick={resetTimer} style={{ background: '#f1f5f9', color: '#475569', border: 'none', padding: '15px 30px', borderRadius: '12px', fontSize: '16px', fontWeight: '600', cursor: 'pointer' }}>
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}