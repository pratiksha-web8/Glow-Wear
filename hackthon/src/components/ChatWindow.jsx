import { useState, useEffect } from 'react';
import { io } from 'socket.io-client';
import { Send, Smile, Paperclip, MoreVertical, Circle, X } from 'lucide-react';

const socket = io();

export default function ChatWindow({ onClose, contact }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const currentContact = contact || {
    id: 't1',
    name: 'Master Ji Designs',
    avatar: 'https://images.unsplash.com/photo-1558222218-b7b54eede3f3?auto=format&fit=crop&q=80&w=400'
  };

  useEffect(() => {
    socket.on('receive_message', (msg) => {
      if (msg.senderId === currentContact.id || msg.receiverId === currentContact.id) {
        setMessages(prev => [...prev, msg]);
      }
    });

    socket.on('user_typing', (data) => {
      if (data.room === `u1_${currentContact.id}`) {
        setIsTyping(data.isTyping);
        setTimeout(() => setIsTyping(false), 3000);
      }
    });

    return () => {
      socket.off('receive_message');
      socket.off('user_typing');
    };
  }, [currentContact.id]);

  const sendMessage = () => {
    if (!input.trim()) return;
    const msg = {
      id: Date.now().toString(),
      senderId: 'u1',
      receiverId: currentContact.id,
      text: input,
      timestamp: new Date().toLocaleTimeString(),
      room: `u1_${currentContact.id}`
    };
    socket.emit('send_message', msg);
    setInput('');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: 'white', borderRadius: '30px', boxShadow: '0 20px 50px rgba(0,0,0,0.1)', overflow: 'hidden', border: '1px solid #fce4ec' }}>
      <div style={{ padding: '20px 24px', background: 'rgba(252, 228, 236, 0.3)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #fce4ec' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ position: 'relative' }}>
            <img 
              src={currentContact.avatar} 
              alt={currentContact.name} 
              style={{ width: '40px', height: '40px', borderRadius: '50%', objectFit: 'cover' }}
            />
            <Circle size={10} fill="#22c55e" color="#22c55e" style={{ position: 'absolute', bottom: 0, right: 0, border: '2px solid white', borderRadius: '50%' }} />
          </div>
          <div>
            <h3 style={{ fontWeight: 'bold', fontSize: '16px' }}>{currentContact.name}</h3>
            <p style={{ fontSize: '11px', color: '#999' }}>Online</p>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '8px' }}>
          {onClose && (
            <button 
              onClick={onClose}
              style={{ padding: '8px', borderRadius: '50%', background: 'rgba(0,0,0,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            >
              <X size={20} />
            </button>
          )}
          <button style={{ padding: '8px', borderRadius: '50%' }}>
            <MoreVertical size={20} />
          </button>
        </div>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px', background: 'rgba(250, 250, 250, 0.5)' }}>
        {messages.map((m) => (
          <div key={m.id} style={{ display: 'flex', justifyContent: m.senderId === 'u1' ? 'flex-end' : 'flex-start' }}>
            <div style={{ 
              maxWidth: '70%', padding: '16px', borderRadius: '16px', boxShadow: '0 2px 5px rgba(0,0,0,0.05)',
              background: m.senderId === 'u1' ? '#d4af37' : 'white',
              color: m.senderId === 'u1' ? 'white' : '#2d3436',
              borderTopRightRadius: m.senderId === 'u1' ? 0 : '16px',
              borderTopLeftRadius: m.senderId === 'u1' ? '16px' : 0
            }}>
              <p style={{ fontSize: '14px' }}>{m.text}</p>
              <p style={{ fontSize: '10px', marginTop: '4px', opacity: 0.5 }}>{m.timestamp}</p>
            </div>
          </div>
        ))}
        {isTyping && (
          <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
            <div style={{ background: 'white', padding: '12px', borderRadius: '16px', boxShadow: '0 2px 5px rgba(0,0,0,0.05)', fontSize: '12px', color: '#999', fontStyle: 'italic' }}>
              Tailor is typing...
            </div>
          </div>
        )}
      </div>

      <div style={{ padding: '16px 24px', background: 'white', borderTop: '1px solid #fce4ec', display: 'flex', alignItems: 'center', gap: '12px' }}>
        <button style={{ color: '#ccc' }}><Paperclip size={20} /></button>
        <input 
          type="text" 
          value={input}
          onChange={(e) => {
            setInput(e.target.value);
            socket.emit('typing', { room: `u1_${currentContact.id}`, isTyping: true });
          }}
          onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
          placeholder="Type your message..."
          style={{ flex: 1, padding: '10px 16px', borderRadius: '12px', background: '#fafafa', border: '1px solid #fce4ec', outline: 'none', fontSize: '14px' }}
        />
        <button style={{ color: '#ccc' }}><Smile size={20} /></button>
        <button 
          onClick={sendMessage}
          style={{ padding: '10px', background: '#d4af37', color: 'white', borderRadius: '12px', boxShadow: '0 6px 12px rgba(212, 175, 55, 0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
        >
          <Send size={20} />
        </button>
      </div>
    </div>
  );
}
