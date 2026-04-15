import { motion, AnimatePresence } from 'framer-motion';
import { Bell, X, Info, CheckCircle, AlertCircle } from 'lucide-react';

const MOCK_NOTIFS = [
  { id: '1', title: 'Order Accepted', message: 'Master Ji has accepted your gown order.', type: 'success', time: '2m ago' },
  { id: '2', title: 'New Message', message: 'You have a new message from Stitch Studio.', type: 'info', time: '1h ago' },
  { id: '3', title: 'Payment Success', message: 'Your payment of $299 was successful.', type: 'success', time: '3h ago' }
];

export default function NotificationPanel({ isOpen, onClose }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            style={{ position: 'fixed', inset: 0, zIndex: 1000, background: 'rgba(0,0,0,0.2)', backdropFilter: 'blur(4px)' }}
          />
          <motion.div
            initial={{ opacity: 0, x: 300 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 300 }}
            style={{ position: 'fixed', right: 0, top: 0, height: '100%', width: '100%', maxWidth: '380px', background: 'white', zIndex: 1001, boxShadow: '-10px 0 30px rgba(0,0,0,0.1)', padding: '32px' }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '48px' }}>
              <h2 style={{ fontSize: '24px', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '12px' }}>
                <Bell size={24} color="#d4af37" /> Notifications
              </h2>
              <button onClick={onClose} style={{ padding: '8px', borderRadius: '50%' }}>
                <X size={24} />
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              {MOCK_NOTIFS.map((n) => (
                <div key={n.id} style={{ display: 'flex', gap: '16px', padding: '16px', borderRadius: '16px', background: '#fafafa', border: '1px solid rgba(252, 228, 236, 0.5)' }}>
                  <div style={{ 
                    width: '40px', height: '40px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                    background: n.type === 'success' ? '#f0fdf4' : n.type === 'alert' ? '#fef2f2' : '#eff6ff',
                    color: n.type === 'success' ? '#16a34a' : n.type === 'alert' ? '#dc2626' : '#2563eb'
                  }}>
                    {n.type === 'success' ? <CheckCircle size={20} /> : 
                     n.type === 'alert' ? <AlertCircle size={20} /> : <Info size={20} />}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '4px' }}>
                      <h4 style={{ fontWeight: 'bold', fontSize: '14px' }}>{n.title}</h4>
                      <span style={{ fontSize: '10px', color: '#ccc', textTransform: 'uppercase' }}>{n.time}</span>
                    </div>
                    <p style={{ fontSize: '12px', color: '#666' }}>{n.message}</p>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ position: 'absolute', bottom: '32px', left: '32px', right: '32px' }}>
              <button style={{ width: '100%', padding: '16px', borderRadius: '16px', border: '1px solid #fce4ec', fontWeight: 'bold', fontSize: '14px' }}>
                Mark all as read
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
