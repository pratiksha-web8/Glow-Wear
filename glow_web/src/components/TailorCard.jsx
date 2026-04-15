import { motion } from 'framer-motion';
import { Star, MapPin, MessageCircle } from 'lucide-react';

export default function TailorCard({ tailor, onClick }) {
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      onClick={onClick}
      style={{ 
        background: 'white', padding: '24px', borderRadius: '20px', display: 'flex', alignItems: 'center', gap: '24px', 
        boxShadow: '0 10px 30px rgba(0,0,0,0.05)', cursor: 'pointer', position: 'relative', overflow: 'hidden' 
      }}
    >
      {tailor.isNew && (
        <div style={{ 
          position: 'absolute', top: '12px', right: '-35px', background: '#d4af37', color: 'white', 
          fontSize: '10px', fontWeight: 'bold', padding: '4px 40px', transform: 'rotate(45deg)', 
          boxShadow: '0 2px 10px rgba(212, 175, 55, 0.3)', textTransform: 'uppercase', letterSpacing: '1px'
        }}>
          New Tailor
        </div>
      )}
      <img 
        src={tailor.image} 
        alt={tailor.name}
        style={{ width: '96px', height: '96px', borderRadius: '50%', objectFit: 'cover', border: '4px solid #fce4ec' }}
      />
      <div style={{ flex: 1 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <h3 style={{ fontSize: '20px', fontWeight: 'bold' }}>{tailor.name}</h3>
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#999', fontSize: '14px', marginTop: '4px' }}>
              <MapPin size={12} /> {tailor.location}
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px', background: '#fce4ec', padding: '4px 8px', borderRadius: '8px', fontSize: '14px' }}>
            <Star size={12} fill="#d4af37" color="#d4af37" />
            <span style={{ fontWeight: 'bold' }}>{tailor.rating}</span>
          </div>
        </div>
        <div style={{ marginTop: '16px', display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          {(Array.isArray(tailor.specialty) ? tailor.specialty : [tailor.specialty]).map(s => (
            <span key={s} style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '1px', background: '#f3e5f5', padding: '4px 8px', borderRadius: '6px' }}>
              {s}
            </span>
          ))}
        </div>
      </div>
      <button style={{ padding: '12px', background: 'rgba(252, 228, 236, 0.3)', borderRadius: '50%' }}>
        <MessageCircle size={24} color="#f8bbd0" />
      </button>
    </motion.div>
  );
}
