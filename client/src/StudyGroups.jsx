import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { FiUsers, FiCheckCircle, FiMessageCircle, FiX, FiSend, FiCpu } from 'react-icons/fi';

export default function StudyGroups() {
  const [joinedGroups, setJoinedGroups] = useState([]);
  const [activeGroup, setActiveGroup] = useState(null);
  const [chatMessage, setChatMessage] = useState('');
  const [groupChats, setGroupChats] = useState({});
  const [isAiTyping, setIsAiTyping] = useState(false);

  const [groups] = useState([
    { id: 1, name: 'Computer Science Squad', members: 12, icon: '💻', desc: 'Discuss algorithms, data structures, and coding projects.' },
    { id: 2, name: 'Med Prep 2026', members: 24, icon: '🧪', desc: 'Share biology notes, chemistry tips, and medical school prep.' },
    { id: 3, name: 'Literature Lovers', members: 18, icon: '📖', desc: 'Book club, essay reviews, and literary analysis.' },
    { id: 4, name: 'Math Wizards', members: 15, icon: '🧮', desc: 'Calculus, algebra, and statistics study sessions.' },
  ]);

  // AI Response Generator
  const getAiResponse = (userMessage, groupName) => {
    const msg = userMessage.toLowerCase();
    
    if (msg.includes('hello') || msg.includes('hi') || msg.includes('hey')) {
      return `Hello! 👋 Welcome to ${groupName}. How can I help you today?`;
    }
    if (msg.includes('assignment') || msg.includes('deadline') || msg.includes('homework')) {
      return "Don't forget to check your Dashboard for upcoming deadlines! You can add new assignments there. 📝";
    }
    if (msg.includes('note') || msg.includes('notes') || msg.includes('pdf')) {
      return "You can upload and share study notes in the 'Study Notes' section. PDFs and images are supported! 📚";
    }
    if (msg.includes('thank') || msg.includes('thanks')) {
      return "You're welcome! 😊 Happy studying!";
    }
    if (msg.includes('calculus') || msg.includes('math') || msg.includes('problem')) {
      return "For math problems, I recommend checking Paul's Online Math Notes or Khan Academy. Also, try our Focus Mode for distraction-free study! 🧮";
    }
    if (msg.includes('help')) {
      return "I'm your AI Study Assistant. You can ask me about assignments, deadlines, study tips, or how to use DeadlineGuard! 🤖";
    }
    
    // Default response
    const defaultResponses = [
      "That's a great question! Let me check... Based on your group's activity, I recommend reviewing the shared notes. 📖",
      "Interesting point! Have you tried adding this to your assignments list so you don't forget? 📝",
      "I'd suggest discussing this with your group members during a Focus Session. Want me to start a timer? ⏱️",
      "Good thought! Don't forget to take breaks while studying. Your mental health matters! 💚"
    ];
    return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
  };

  const handleJoin = (group) => {
    if (joinedGroups.includes(group.id)) {
      setActiveGroup(group);
      return;
    }
    setJoinedGroups([...joinedGroups, group.id]);
    toast.success(`You joined "${group.name}"! 🎉`);
    setActiveGroup(group);
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!chatMessage.trim()) return;
    
    const userMsg = {
      id: Date.now(),
      sender: 'You',
      text: chatMessage,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isAi: false
    };

    setGroupChats(prev => ({
      ...prev,
      [activeGroup.id]: [...(prev[activeGroup.id] || []), userMsg]
    }));
    setChatMessage('');
    setIsAiTyping(true);

    // AI Reply after 1.5 seconds
    setTimeout(() => {
      const aiReply = {
        id: Date.now() + 1,
        sender: 'AI Assistant',
        text: getAiResponse(chatMessage, activeGroup.name),
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isAi: true
      };
      setGroupChats(prev => ({
        ...prev,
        [activeGroup.id]: [...(prev[activeGroup.id] || []), aiReply]
      }));
      setIsAiTyping(false);
    }, 1500);
  };

  return (
    <div className="page-container">
      <div style={{ textAlign: 'center', marginBottom: '50px' }}>
        <h1 className="page-title">Study Groups 👥</h1>
        <p className="page-subtitle" style={{ maxWidth: '600px', margin: '0 auto' }}>
          Collaborate with peers, share resources, and conquer deadlines together. AI Assistant included! 🤖
        </p>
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
                {isJoined ? <><FiMessageCircle /> Open Group Chat</> : <><FiMessageCircle /> Join Group</>}
              </button>
            </div>
          );
        })}
      </div>

      {/* Group Chat Modal */}
      {activeGroup && (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(15, 23, 42, 0.7)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 9999, padding: '20px' }}>
          <div style={{ background: 'white', borderRadius: '16px', width: '100%', maxWidth: '600px', height: '80vh', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
            
            {/* Header */}
            <div style={{ padding: '20px', borderBottom: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#0f172a', color: 'white' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ fontSize: '24px' }}>{activeGroup.icon}</div>
                <div>
                  <h3 style={{ fontSize: '16px', fontWeight: '700', margin: 0 }}>{activeGroup.name}</h3>
                  <p style={{ fontSize: '12px', color: '#94a3b8', margin: 0, display: 'flex', alignItems: 'center', gap: '5px' }}>
                    <FiCpu size={12} /> AI Assistant Active
                  </p>
                </div>
              </div>
              <button onClick={() => setActiveGroup(null)} style={{ background: 'transparent', border: 'none', color: 'white', cursor: 'pointer', fontSize: '24px' }}><FiX /></button>
            </div>

            {/* Chat Area */}
            <div style={{ flex: 1, padding: '20px', overflowY: 'auto', background: '#f8fafc', display: 'flex', flexDirection: 'column', gap: '15px' }}>
              
              {/* Welcome Message */}
              <div style={{ alignSelf: 'flex-start', background: 'white', padding: '10px 15px', borderRadius: '12px', borderBottomLeftRadius: '0', boxShadow: '0 2px 5px rgba(0,0,0,0.05)', maxWidth: '80%', borderLeft: '3px solid #0d9488' }}>
                <p style={{ fontSize: '14px', color: '#0f172a', margin: 0 }}>
                  <strong>🤖 AI Assistant:</strong> Welcome to {activeGroup.name}! Ask me anything about assignments, deadlines, or study tips.
                </p>
              </div>

              {/* Chat Messages */}
              {(groupChats[activeGroup.id] || []).map((msg) => (
                <div key={msg.id} style={{ 
                  alignSelf: msg.isAi ? 'flex-start' : 'flex-end', 
                  background: msg.isAi ? 'white' : '#0d9488', 
                  padding: '10px 15px', 
                  borderRadius: '12px', 
                  borderBottomLeftRadius: msg.isAi ? '0' : '12px',
                  borderBottomRightRadius: msg.isAi ? '12px' : '0',
                  maxWidth: '80%', 
                  color: msg.isAi ? '#0f172a' : 'white',
                  boxShadow: '0 2px 5px rgba(0,0,0,0.05)',
                  borderLeft: msg.isAi ? '3px solid #0d9488' : 'none'
                }}>
                  {msg.isAi && <p style={{ fontSize: '11px', fontWeight: '700', color: '#0d9488', marginBottom: '4px' }}>🤖 AI Assistant</p>}
                  <p style={{ fontSize: '14px', margin: 0 }}>{msg.text}</p>
                  <span style={{ fontSize: '10px', color: msg.isAi ? '#94a3b8' : '#ccfbf1', marginTop: '4px', display: 'block', textAlign: msg.isAi ? 'left' : 'right' }}>{msg.time}</span>
                </div>
              ))}

              {/* AI Typing Indicator */}
              {isAiTyping && (
                <div style={{ alignSelf: 'flex-start', background: 'white', padding: '10px 15px', borderRadius: '12px', borderBottomLeftRadius: '0', boxShadow: '0 2px 5px rgba(0,0,0,0.05)', display: 'flex', alignItems: 'center', gap: '5px', borderLeft: '3px solid #0d9488' }}>
                  <span style={{ fontSize: '11px', fontWeight: '700', color: '#0d9488' }}>🤖 AI is typing</span>
                  <span style={{ display: 'flex', gap: '3px' }}>
                    <span style={{ width: '4px', height: '4px', background: '#0d9488', borderRadius: '50%', animation: 'bounce 1s infinite' }}></span>
                    <span style={{ width: '4px', height: '4px', background: '#0d9488', borderRadius: '50%', animation: 'bounce 1s infinite 0.2s' }}></span>
                    <span style={{ width: '4px', height: '4px', background: '#0d9488', borderRadius: '50%', animation: 'bounce 1s infinite 0.4s' }}></span>
                  </span>
                </div>
              )}
            </div>

            {/* Input Area */}
            <form onSubmit={handleSendMessage} style={{ padding: '15px', borderTop: '1px solid #e2e8f0', display: 'flex', gap: '10px', background: 'white' }}>
              <input 
                type="text" 
                placeholder="Ask AI Assistant anything..." 
                value={chatMessage} 
                onChange={(e) => setChatMessage(e.target.value)} 
                style={{ flex: 1, padding: '12px', border: '1px solid #e2e8f0', borderRadius: '8px', outline: 'none', fontSize: '14px' }} 
              />
              <button type="submit" style={{ background: '#0d9488', color: 'white', border: 'none', borderRadius: '8px', padding: '0 20px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <FiSend />
              </button>
            </form>
          </div>
        </div>
      )}

      {/* CSS Animation for typing indicator */}
      <style>{`
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-4px); }
        }
      `}</style>
    </div>
  );
}