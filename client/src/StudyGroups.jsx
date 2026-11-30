import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { FiUsers, FiCheckCircle, FiX, FiLogOut, FiMessageCircle, FiSend } from 'react-icons/fi';

export default function StudyGroups() {
  const [joinedGroups, setJoinedGroups] = useState([]);
  const [activeGroup, setActiveGroup] = useState(null);
  const [chatMessage, setChatMessage] = useState('');
  const [groupChats, setGroupChats] = useState({});

  const groups = [
    { id: 1, name: 'Computer Science Squad', members: 12, icon: '💻', desc: 'Discuss algorithms, data structures, and coding projects.', membersList: ['Alex', 'Sarah', 'John', 'Emily'] },
    { id: 2, name: 'Med Prep 2026', members: 24, icon: '🧪', desc: 'Share biology notes, chemistry tips, and medical school prep.', membersList: ['Dr. Smith', 'Riya', 'Tanvir'] },
    { id: 3, name: 'Literature Lovers', members: 18, icon: '📖', desc: 'Book club, essay reviews, and literary analysis.', membersList: ['Ms. Davis', 'Priya', 'Rahul'] },
    { id: 4, name: 'Math Wizards', members: 15, icon: '🧮', desc: 'Calculus, algebra, and statistics study sessions.', membersList: ['Prof. Lee', 'Amit', 'Sneha'] },
  ];

  const handleJoin = (group) => {
    if (!joinedGroups.includes(group.id)) {
      setJoinedGroups([...joinedGroups, group.id]);
      toast.success(`You joined "${group.name}"! 🎉`);
    }
    setActiveGroup(group); // Modal khulbe
  };

  const handleLeave = (group) => {
    setJoinedGroups(joinedGroups.filter(id => id !== group.id));
    setActiveGroup(null);
    toast.success(`Left "${group.name}"`);
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!chatMessage.trim()) return;
    
    const newMessage = {
      id: Date.now(),
      sender: 'You',
      text: chatMessage,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setGroupChats(prev => ({
      ...prev,
      [activeGroup.id]: [...(prev[activeGroup.id] || []), newMessage]
    }));
    setChatMessage('');
  };

  return (
    <div className="page-container">
      <div style={{ textAlign: 'center', marginBottom: '50px' }}>
        <h1 className="page-title">Study Groups 👥</h1>
        <p className="page-subtitle" style={{ maxWidth: '600px', margin: '0 auto' }}>Collaborate with peers, share resources, and conquer deadlines together.</p>
      </div>

      <img src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" alt="Study Group" style={{ width: '100%', height: '300px', objectFit: 'cover', borderRadius: '24px', marginBottom: '40px' }} />
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
        {groups.map((group) => {
          const isJoined = joinedGroups.includes(group.id);
          return (
            <div key={group.id} style={{ background: 'white', padding: '25px', borderRadius: '16px', border: isJoined ? '2px solid #0d9488' : '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', transition: 'all 0.2s' }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 10px 20px rgba(0,0,0,0.05)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '15px' }}>
                <div style={{ fontSize: '30px' }}>{group.icon}</div>
                {isJoined && <div style={{ background: '#f0fdfa', color: '#0d9488', padding: '4px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '4px' }}><FiCheckCircle size={12} /> Joined</div>}
              </div>
              <h3 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '8px', color: '#0f172a' }}>{group.name}</h3>
              <p style={{ color: '#64748b', fontSize: '13px', marginBottom: '15px', display: 'flex', alignItems: 'center', gap: '5px' }}><FiUsers size={14} /> {group.members} members • Active</p>
              <p style={{ color: '#475569', fontSize: '14px', marginBottom: '20px', flex: 1, lineHeight: '1.5' }}>{group.desc}</p>
              
              <button onClick={() => handleJoin(group)} style={{ width: '100%', padding: '12px', background: isJoined ? '#0d9488' : '#0f766e', color: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', border: 'none', borderRadius: '8px', fontWeight: '600', fontSize: '14px', transition: 'all 0.2s' }}
                onMouseEnter={(e) => e.currentTarget.style.opacity = '0.9'}
                onMouseLeave={(e) => e.currentTarget.style.opacity = '1'}
              >
                {isJoined ? <><FiMessageCircle /> Open Group</> : <><FiUsers /> Join Group</>}
              </button>
            </div>
          );
        })}
      </div>

      {/* Group Details Modal with Chat */}
      {activeGroup && (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(15, 23, 42, 0.7)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 9999, padding: '20px' }}>
          <div style={{ background: 'white', borderRadius: '16px', width: '100%', maxWidth: '600px', height: '80vh', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
            
            {/* Header */}
            <div style={{ padding: '20px', borderBottom: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#0f172a', color: 'white' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ fontSize: '32px' }}>{activeGroup.icon}</div>
                <div>
                  <h3 style={{ fontSize: '18px', fontWeight: '700', margin: 0 }}>{activeGroup.name}</h3>
                  <p style={{ fontSize: '13px', color: '#94a3b8', margin: 0 }}>{activeGroup.members} members • Active now</p>
                </div>
              </div>
              <button onClick={() => setActiveGroup(null)} style={{ background: 'transparent', border: 'none', color: 'white', cursor: 'pointer', fontSize: '24px' }}><FiX /></button>
            </div>

            {/* Chat Area */}
            <div style={{ flex: 1, padding: '20px', overflowY: 'auto', background: '#f8fafc', display: 'flex', flexDirection: 'column', gap: '15px' }}>
              <div style={{ alignSelf: 'flex-start', background: 'white', padding: '10px 15px', borderRadius: '12px', borderBottomLeftRadius: '0', boxShadow: '0 2px 5px rgba(0,0,0,0.05)', maxWidth: '80%' }}>
                <p style={{ fontSize: '14px', color: '#0f172a', margin: 0 }}>Hey everyone! Did anyone solve problem 4?</p>
                <span style={{ fontSize: '10px', color: '#94a3b8', marginTop: '4px', display: 'block' }}>Alex • 10:30 AM</span>
              </div>
              <div style={{ alignSelf: 'flex-start', background: 'white', padding: '10px 15px', borderRadius: '12px', borderBottomLeftRadius: '0', boxShadow: '0 2px 5px rgba(0,0,0,0.05)', maxWidth: '80%' }}>
                <p style={{ fontSize: '14px', color: '#0f172a', margin: 0 }}>Yes, check the shared notes in Study Notes.</p>
                <span style={{ fontSize: '10px', color: '#94a3b8', marginTop: '4px', display: 'block' }}>Sarah • 10:32 AM</span>
              </div>

              {(groupChats[activeGroup.id] || []).map((msg) => (
                <div key={msg.id} style={{ alignSelf: 'flex-end', background: '#0d9488', padding: '10px 15px', borderRadius: '12px', borderBottomRightRadius: '0', maxWidth: '80%', color: 'white' }}>
                  <p style={{ fontSize: '14px', margin: 0 }}>{msg.text}</p>
                  <span style={{ fontSize: '10px', color: '#ccfbf1', marginTop: '4px', display: 'block', textAlign: 'right' }}>You • {msg.time}</span>
                </div>
              ))}
            </div>

            {/* Input */}
            <form onSubmit={handleSendMessage} style={{ padding: '15px', borderTop: '1px solid #e2e8f0', display: 'flex', gap: '10px', background: 'white' }}>
              <input type="text" placeholder="Type a message..." value={chatMessage} onChange={(e) => setChatMessage(e.target.value)} style={{ flex: 1, padding: '12px', border: '1px solid #e2e8f0', borderRadius: '8px', outline: 'none', fontSize: '14px' }} />
              <button type="submit" style={{ background: '#0d9488', color: 'white', border: 'none', borderRadius: '8px', padding: '0 20px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <FiSend />
              </button>
            </form>

            {/* Leave Group Button */}
            <div style={{ padding: '10px 15px', borderTop: '1px solid #e2e8f0', background: 'white', display: 'flex', justifyContent: 'center' }}>
              <button onClick={() => handleLeave(activeGroup)} style={{ background: 'transparent', border: 'none', color: '#ef4444', fontSize: '13px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px' }}>
                <FiLogOut /> Leave Group
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}