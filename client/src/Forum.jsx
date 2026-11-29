import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Forum() {
  const navigate = useNavigate();
  const [openThread, setOpenThread] = useState(null);

  const threads = [
    { id: 1, title: 'How to balance part-time work and studies?', author: 'Student_10', replies: 12, content: 'I am struggling to manage my 20 hours/week job and 5 courses. Any tips on time blocking?', comments: ['Try the Pomodoro technique!', 'Use DeadlineGuard to prioritize high-weight tasks.', 'Wake up 1 hour earlier to study.'] },
    { id: 2, title: 'Best resources for Calculus II?', author: 'Student_11', replies: 8, content: 'I am looking for free practice problems and video lectures for Calculus II.', comments: ['Paul\'s Online Math Notes is a lifesaver.', 'Check MIT OpenCourseWare on YouTube.', 'Khan Academy is great for basics.'] },
    { id: 3, title: 'Tips for writing research papers?', author: 'Student_12', replies: 15, content: 'How do you structure a 10-page research paper without getting overwhelmed?', comments: ['Start with an outline.', 'Use Zotero for citations.', 'Write the body first, intro last.'] },
  ];

  return (
    <div className="page-container">
      <h1 className="page-title">Student Forum 💬</h1>
      <p className="page-subtitle">Ask questions, share resources, and help fellow students.</p>
      
      <div style={{ marginTop: '30px', display: 'flex', flexDirection: 'column', gap: '15px' }}>
        {threads.map((thread) => (
          <div key={thread.id} style={{ background: 'white', borderRadius: '12px', border: '1px solid #e2e8f0', overflow: 'hidden' }}>
            <div 
              onClick={(e) => { e.stopPropagation(); setOpenThread(openThread === thread.id ? null : thread.id); }} 
              style={{ padding: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer' }}
            >
              <div>
                <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#0f172a' }}>{thread.title}</h3>
                <p style={{ color: '#64748b', fontSize: '13px', marginTop: '5px' }}>Posted by {thread.author}</p>
              </div>
              <span style={{ background: '#ccfbf1', color: '#0d9488', padding: '5px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: '600' }}>{thread.replies} Replies</span>
            </div>
            
            {openThread === thread.id && (
              <div style={{ padding: '20px', background: '#f8fafc', borderTop: '1px solid #e2e8f0' }}>
                <p style={{ fontSize: '14px', color: '#475569', marginBottom: '15px', fontStyle: 'italic' }}>"{thread.content}"</p>
                <h4 style={{ fontSize: '14px', fontWeight: '700', marginBottom: '10px' }}>Replies:</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {thread.comments.map((comment, i) => (
                    <div key={i} style={{ background: 'white', padding: '10px 15px', borderRadius: '8px', fontSize: '14px', color: '#334155', border: '1px solid #e2e8f0' }}>
                      <strong>User_{i+1}: </strong>{comment}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}