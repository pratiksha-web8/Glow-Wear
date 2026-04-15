import { useState, useEffect } from 'react';
import ChatWindow from '../components/ChatWindow.jsx';
import { Search, MoreVertical } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { TAILORS } from '../constants.js';

const CONTACTS = [
  { id: 't1', name: 'Master Ji Designs', lastMsg: 'Your order is ready!', time: '10:30 AM', online: true, avatar: 'https://images.unsplash.com/photo-1558222218-b7b54eede3f3?auto=format&fit=crop&q=80&w=400' },
  { id: 't2', name: 'The Stitch Studio', lastMsg: 'Can we discuss the fabric?', time: 'Yesterday', online: false, avatar: 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&q=80&w=400' },
  { id: 't3', name: 'Elegant Fits', lastMsg: 'Measurement received.', time: '2 days ago', online: true, avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=400' },
];

export default function Messages() {
  const location = useLocation();
  const [contacts, setContacts] = useState(CONTACTS);
  const [selectedContact, setSelectedContact] = useState(CONTACTS[0]);

  useEffect(() => {
    if (location.state?.tailorId) {
      const tailor = TAILORS.find(t => t.id === location.state.tailorId);
      if (tailor) {
        const newContact = {
          id: tailor.id,
          name: tailor.name,
          avatar: tailor.image,
          online: true,
          lastMsg: 'Starting a new conversation...',
          time: 'Just now'
        };
        
        // Use setTimeout to avoid synchronous setState in effect warning
        setTimeout(() => {
          setContacts(prev => {
            if (!prev.find(c => c.id === newContact.id)) {
              return [newContact, ...prev];
            }
            return prev;
          });
          setSelectedContact(newContact);
        }, 0);
      }
    }
  }, [location.state]);

  return (
    <div className="container" style={{ paddingTop: '140px', paddingBottom: '60px', height: '100vh', display: 'flex', gap: '30px' }}>
      {/* Sidebar */}
      <div style={{ width: '350px', background: 'white', borderRadius: '30px', boxShadow: '0 10px 30px rgba(0,0,0,0.05)', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <div style={{ padding: '30px', borderBottom: '1px solid #eee' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h1 style={{ fontSize: '24px', fontWeight: 'bold' }}>Messages</h1>
            <button style={{ background: 'none', border: 'none', cursor: 'pointer' }}><MoreVertical size={20} /></button>
          </div>
          <div style={{ position: 'relative' }}>
            <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#999' }} />
            <input 
              type="text" 
              placeholder="Search chats..." 
              style={{ width: '100%', padding: '12px 12px 12px 40px', borderRadius: '12px', border: '1px solid #eee', background: '#f9f9f9', outline: 'none' }}
            />
          </div>
        </div>

        <div style={{ flex: 1, overflowY: 'auto' }}>
          {contacts.map((contact) => (
            <div 
              key={contact.id} 
              onClick={() => setSelectedContact(contact)}
              style={{ 
                padding: '20px 30px', display: 'flex', gap: '15px', cursor: 'pointer', 
                background: selectedContact.id === contact.id ? 'rgba(212, 175, 55, 0.05)' : 'transparent',
                borderLeft: selectedContact.id === contact.id ? '4px solid #d4af37' : '4px solid transparent'
              }}
            >
              <div style={{ position: 'relative' }}>
                <img src={contact.avatar} alt={contact.name} style={{ width: '50px', height: '50px', borderRadius: '50%', objectFit: 'cover' }} />
                {contact.online && <div style={{ position: 'absolute', bottom: 0, right: 0, width: '12px', height: '12px', background: '#22c55e', border: '2px solid white', borderRadius: '50%' }} />}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                  <h4 style={{ fontWeight: '600', fontSize: '16px' }}>{contact.name}</h4>
                  <span style={{ fontSize: '12px', color: '#999' }}>{contact.time}</span>
                </div>
                <p style={{ fontSize: '13px', color: '#666', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{contact.lastMsg}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Chat Area */}
      <div style={{ flex: 1, height: '100%' }}>
        <ChatWindow key={selectedContact.id} contact={selectedContact} />
      </div>
    </div>
  );
}
