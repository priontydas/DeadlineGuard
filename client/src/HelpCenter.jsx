import React, { useState, useRef, useEffect } from 'react';
import toast from 'react-hot-toast';
import { FaDiscord } from 'react-icons/fa';
import { FiMail, FiSend, FiCpu, FiX } from 'react-icons/fi';

export default function HelpCenter() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [chatOpen, setChatOpen] = useState(false);
  const [chatMessage, setChatMessage] = useState('');
  const [chatHistory, setChatHistory] = useState([
    { sender: 'ai', text: 'Hello! 👋 I am your AI Study Assistant. Ask me anything about assignments, deadlines, or study tips!' }
  ]);
  const [isAiTyping, setIsAiTyping] = useState(false);
  const chatEndRef = useRef(null);

  // Discord Invite Link
  const DISCORD_INVITE_LINK = "https://discord.gg/YOUR_PERMANENT_CODE";

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatHistory, isAiTyping]);

  const getAiResponse = (userMessage) => {
    const msg = userMessage.toLowerCase();
    if (msg.includes('hello') || msg.includes('hi') || msg.includes('hey')) {
      return "Hello! 👋 How can I help you today?";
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
    if (msg.includes('math') || msg.includes('calculus') || msg.includes('problem')) {
      return "For math problems, I recommend checking Paul's Online Math Notes or Khan Academy. Also, try our Focus Mode for distraction-free study! 🧮";
    }
    if (msg.includes('help')) {
      return "I'm your AI Study Assistant. You can ask me about assignments, deadlines, study tips, or how to use DeadlineGuard! 🤖";
    }
    const defaultResponses = [
      "That's a great question! Let me check... Based on your activity, I recommend reviewing your assignments. 📖",
      "Interesting point! Have you tried adding this to your assignments list so you don't forget? 📝",
      "I'd suggest discussing this with your group members during a Focus Session. Want me to start a timer? ⏱️",
      "Good thought! Don't forget to take breaks while studying. Your mental health matters! 💚"
    ];
    return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
  };

  const handleSendChat = (e) => {
    e.preventDefault();
    if (!chatMessage.trim()) return;

    setChatHistory([...chatHistory, { sender: 'user', text: chatMessage }]);
    setChatMessage('');
    setIsAiTyping(true);

    setTimeout(() => {
      setChatHistory(prev => [...prev, { sender: 'ai', text: getAiResponse(chatMessage) }]);
      setIsAiTyping(false);
    }, 1200);
  };

  const handleDiscordClick = () => {
    if (DISCORD_INVITE_LINK.includes("YOUR_PERMANENT_CODE")) {
      toast.error("Admin: Please update your Discord invite link!");
      return;
    }
    window.open(DISCORD_INVITE_LINK, "_blank", "noopener,noreferrer");
    toast.success("Opening Discord... 🚀");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success('Message sent! Our team will reply within 24 hours.');
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <div className="page-container">
      <h1 className="page-title">Help Center 🆘</h1>
      <p className="page-subtitle">Need help? We are here for you. Reach out to our support team.</p>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px', marginTop: '40px' }}>
        
        {/* Contact Form */}
        <div style={{ background: 'white', padding: '30px', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
          <h3 style={{ fontSize: '20px', fontWeight: '700', marginBottom: '20px', color: '#0f172a' }}>Send us a message</h3>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <input required type="text" placeholder="Your Name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} style={{ width: '100%', padding: '12px', border: '1px solid #e2e8f0', borderRadius: '8px', outline: 'none' }} />
            <div style={{ position: 'relative' }}>
              <FiMail style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
              <input required type="email" placeholder="Your Email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} style={{ width: '100%', padding: '12px 12px 12px 40px', border: '1px solid #e2e8f0', borderRadius: '8px', outline: 'none' }} />
            </div>
            <textarea required placeholder="How can we help?" rows="4" value={form.message} onChange={e => setForm({...form, message: e.target.value})} style={{ padding: '12px', border: '1px solid #e2e8f0', borderRadius: '8px', resize: 'vertical', outline: 'none' }}></textarea>
            <button type="submit" className="btn-primary" style={{ padding: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
              <FiSend /> Send Message
            </button>
          </form>
        </div>

        {/* Discord & AI Chatbot */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ background: 'white', padding: '30px', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
            <h3 style={{ fontSize: '20px', fontWeight: '700', marginBottom: '20px', color: '#0f172a' }}>Join our Community</h3>
            <p style={{ color: '#64748b', marginBottom: '20px', fontSize: '14px', lineHeight: '1.6' }}>Get real-time help from our team and other students directly on Discord.</p>
            <button onClick={handleDiscordClick} style={{ display: 'flex', alignItems: 'center', gap: '10px', background: '#5865F2', color: 'white', padding: '15px', borderRadius: '12px', fontWeight: '600', justifyContent: 'center', marginBottom: '15px', transition: 'all 0.2s', border: 'none', cursor: 'pointer', width: '100%' }}
              onMouseEnter={(e) => { e.currentTarget.style.background = '#4752C4'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = '#5865F2'; e.currentTarget.style.transform = 'translateY(0)'; }}
            >
              <FaDiscord size={24} /> Join Discord Server
            </button>
          </div>

          {/* AI Chatbot Card */}
          <div style={{ background: '#0f172a', padding: '30px', borderRadius: '16px', border: '1px solid #1e293b' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '15px' }}>
              <div style={{ background: '#0d9488', padding: '10px', borderRadius: '50%', color: 'white', fontSize: '20px' }}><FiCpu /></div>
              <div>
                <h3 style={{ fontSize: '18px', fontWeight: '700', color: 'white', margin: 0 }}>AI Study Assistant</h3>
                <p style={{ fontSize: '12px', color: '#94a3b8', margin: 0 }}>Available 24/7</p>
              </div>
            </div>
            <p style={{ color: '#94a3b8', fontSize: '14px', marginBottom: '20px', lineHeight: '1.6' }}>Get instant answers to your questions about assignments, deadlines, and study tips.</p>
            <button onClick={() => setChatOpen(true)} style={{ background: '#0d9488', color: 'white', padding: '12px', borderRadius: '8px', border: 'none', fontWeight: '600', cursor: 'pointer', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
              <FiCpu /> Chat with AI Assistant
            </button>
          </div>
        </div>
      </div>

      {/* AI Chat Modal */}
      {chatOpen && (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(15, 23, 42, 0.7)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 9999, padding: '20px' }}>
          <div style={{ background: 'white', borderRadius: '16px', width: '100%', maxWidth: '500px', height: '70vh', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
            <div style={{ padding: '20px', borderBottom: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#0f172a', color: 'white' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <FiCpu size={20} />
                <h3 style={{ fontSize: '16px', fontWeight: '700', margin: 0 }}>AI Study Assistant</h3>
              </div>
              <button onClick={() => setChatOpen(false)} style={{ background: 'transparent', border: 'none', color: 'white', cursor: 'pointer', fontSize: '24px' }}><FiX /></button>
            </div>

            <div style={{ flex: 1, padding: '20px', overflowY: 'auto', background: '#f8fafc', display: 'flex', flexDirection: 'column', gap: '15px' }}>
              {chatHistory.map((msg, i) => (
                <div key={i} style={{ alignSelf: msg.sender === 'ai' ? 'flex-start' : 'flex-end', background: msg.sender === 'ai' ? 'white' : '#0d9488', padding: '10px 15px', borderRadius: '12px', borderBottomLeftRadius: msg.sender === 'ai' ? '0' : '12px', borderBottomRightRadius: msg.sender === 'ai' ? '12px' : '0', maxWidth: '80%', color: msg.sender === 'ai' ? '#0f172a' : 'white', boxShadow: '0 2px 5px rgba(0,0,0,0.05)' }}>
                  {msg.sender === 'ai' && <p style={{ fontSize: '11px', fontWeight: '700', color: '#0d9488', marginBottom: '4px' }}>🤖 AI Assistant</p>}
                  <p style={{ fontSize: '14px', margin: 0 }}>{msg.text}</p>
                </div>
              ))}
              {isAiTyping && (
                <div style={{ alignSelf: 'flex-start', background: 'white', padding: '10px 15px', borderRadius: '12px', borderBottomLeftRadius: '0', boxShadow: '0 2px 5px rgba(0,0,0,0.05)', display: 'flex', alignItems: 'center', gap: '5px' }}>
                  <span style={{ fontSize: '11px', fontWeight: '700', color: '#0d9488' }}>AI is typing</span>
                  <span style={{ display: 'flex', gap: '3px' }}>
                    <span style={{ width: '4px', height: '4px', background: '#0d9488', borderRadius: '50%', animation: 'bounce 1s infinite' }}></span>
                    <span style={{ width: '4px', height: '4px', background: '#0d9488', borderRadius: '50%', animation: 'bounce 1s infinite 0.2s' }}></span>
                    <span style={{ width: '4px', height: '4px', background: '#0d9488', borderRadius: '50%', animation: 'bounce 1s infinite 0.4s' }}></span>
                  </span>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            <form onSubmit={handleSendChat} style={{ padding: '15px', borderTop: '1px solid #e2e8f0', display: 'flex', gap: '10px', background: 'white' }}>
              <input type="text" placeholder="Ask AI anything..." value={chatMessage} onChange={(e) => setChatMessage(e.target.value)} style={{ flex: 1, padding: '12px', border: '1px solid #e2e8f0', borderRadius: '8px', outline: 'none', fontSize: '14px' }} />
              <button type="submit" style={{ background: '#0d9488', color: 'white', border: 'none', borderRadius: '8px', padding: '0 20px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <FiSend />
              </button>
            </form>
          </div>
        </div>
      )}

      <style>{`@keyframes bounce { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-4px); } }`}</style>
    </div>
  );
}