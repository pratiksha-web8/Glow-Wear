import { motion, AnimatePresence } from 'framer-motion';
import { X, Star, MapPin, MessageCircle, CheckCircle, Clock, Inbox, Image as ImageIcon, Truck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function TailorProfileModal({ tailor, onClose }) {
  const navigate = useNavigate();
  if (!tailor) return null;

  const handleMessage = () => {
    navigate('/messages', { state: { tailorId: tailor.id } });
    onClose();
  };

  const handleHire = () => {
    navigate('/checkout', { state: { tailorId: tailor.id, tailorName: tailor.name } });
    onClose();
  };

  return (
    <AnimatePresence>
      <div 
        style={{ 
          position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', 
          background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', 
          justifyContent: 'center', zIndex: 1000, padding: '20px' 
        }}
        onClick={onClose}
      >
        <motion.div 
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          style={{ 
            background: 'white', width: '100%', maxWidth: '800px', maxHeight: '90vh', 
            borderRadius: '30px', overflowY: 'auto', position: 'relative',
            boxShadow: '0 25px 50px rgba(0,0,0,0.2)'
          }}
          onClick={e => e.stopPropagation()}
        >
          {/* Close Button */}
          <button 
            onClick={onClose}
            style={{ position: 'absolute', top: '20px', right: '20px', padding: '10px', background: '#f5f5f5', borderRadius: '50%', border: 'none', cursor: 'pointer', zIndex: 10 }}
          >
            <X size={20} />
          </button>

          {/* Header Section */}
          <div style={{ padding: '40px', background: 'linear-gradient(to bottom, #fce4ec, white)', borderBottom: '1px solid #fce4ec' }}>
            <div style={{ display: 'flex', gap: '32px', alignItems: 'center' }}>
              <img 
                src={tailor.image} 
                alt={tailor.name}
                style={{ width: '150px', height: '150px', borderRadius: '50%', objectFit: 'cover', border: '6px solid white', boxShadow: '0 10px 20px rgba(0,0,0,0.1)' }}
              />
              <div>
                <h2 style={{ fontSize: '32px', fontWeight: 'bold', color: '#2d3436' }}>{tailor.name}</h2>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginTop: '8px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#999' }}>
                    <MapPin size={16} /> {tailor.location}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px', background: '#d4af37', color: 'white', padding: '4px 12px', borderRadius: '20px', fontSize: '14px' }}>
                    <Star size={14} fill="white" /> {tailor.rating}
                  </div>
                </div>
                <div style={{ marginTop: '16px', display: 'flex', gap: '12px' }}>
                  <button 
                    onClick={handleMessage}
                    style={{ padding: '12px 24px', background: '#d4af37', color: 'white', borderRadius: '12px', border: 'none', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '8px' }}
                  >
                    <MessageCircle size={20} /> Message Tailor
                  </button>
                  <button 
                    onClick={handleHire}
                    style={{ padding: '12px 24px', background: 'white', color: '#d4af37', border: '2px solid #d4af37', borderRadius: '12px', fontWeight: 'bold' }}
                  >
                    Hire Now
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Stats Section */}
          <div style={{ padding: '40px', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', borderBottom: '1px solid #f5f5f5' }}>
            <div style={{ textAlign: 'center', padding: '16px', background: '#f9f9f9', borderRadius: '20px' }}>
              <Inbox size={20} color="#d4af37" style={{ margin: '0 auto 8px' }} />
              <div style={{ fontSize: '20px', fontWeight: 'bold' }}>{tailor.stats?.received || 0}</div>
              <div style={{ fontSize: '10px', color: '#999', textTransform: 'uppercase', letterSpacing: '1px' }}>Orders Got</div>
            </div>
            <div style={{ textAlign: 'center', padding: '16px', background: '#f9f9f9', borderRadius: '20px' }}>
              <CheckCircle size={20} color="#22c55e" style={{ margin: '0 auto 8px' }} />
              <div style={{ fontSize: '20px', fontWeight: 'bold' }}>{tailor.stats?.completed || 0}</div>
              <div style={{ fontSize: '10px', color: '#999', textTransform: 'uppercase', letterSpacing: '1px' }}>Completed</div>
            </div>
            <div style={{ textAlign: 'center', padding: '16px', background: '#f9f9f9', borderRadius: '20px' }}>
              <Clock size={20} color="#3b82f6" style={{ margin: '0 auto 8px' }} />
              <div style={{ fontSize: '20px', fontWeight: 'bold' }}>{tailor.stats?.ongoing || 0}</div>
              <div style={{ fontSize: '10px', color: '#999', textTransform: 'uppercase', letterSpacing: '1px' }}>On Road</div>
            </div>
            <div style={{ textAlign: 'center', padding: '16px', background: '#f9f9f9', borderRadius: '20px' }}>
              <Truck size={20} color="#f8bbd0" style={{ margin: '0 auto 8px' }} />
              <div style={{ fontSize: '20px', fontWeight: 'bold' }}>{tailor.stats?.delivered || 45}</div>
              <div style={{ fontSize: '10px', color: '#999', textTransform: 'uppercase', letterSpacing: '1px' }}>Delivered</div>
            </div>
          </div>

          {/* Portfolio Section */}
          <div style={{ padding: '40px', borderBottom: '1px solid #f5f5f5' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '24px' }}>
              <ImageIcon size={20} color="#d4af37" />
              <h3 style={{ fontSize: '20px', fontWeight: 'bold' }}>Mastered Designs</h3>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: '16px' }}>
              {tailor.portfolio?.map((img, idx) => (
                <motion.img 
                  key={idx}
                  whileHover={{ scale: 1.05 }}
                  src={img} 
                  alt={`Portfolio ${idx}`}
                  style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '16px', boxShadow: '0 5px 15px rgba(0,0,0,0.1)' }}
                />
              ))}
            </div>
          </div>

          {/* Reviews Section */}
          <div style={{ padding: '40px' }}>
            <h3 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '24px' }}>Customer Reviews</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              {Array.isArray(tailor.reviews) && tailor.reviews.length > 0 ? (
                tailor.reviews.map((review) => (
                  <div key={review.id} style={{ padding: '20px', background: '#f9f9f9', borderRadius: '20px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                      <div style={{ fontWeight: 'bold' }}>{review.user}</div>
                      <div style={{ color: '#999', fontSize: '12px' }}>{review.date}</div>
                    </div>
                    <div style={{ display: 'flex', gap: '4px', marginBottom: '12px' }}>
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={14} fill={i < review.rating ? "#d4af37" : "none"} color={i < review.rating ? "#d4af37" : "#ccc"} />
                      ))}
                    </div>
                    <p style={{ color: '#666', lineHeight: '1.6' }}>{review.comment}</p>
                  </div>
                ))
              ) : (
                <div style={{ textAlign: 'center', color: '#999', padding: '20px' }}>
                  No reviews yet for this tailor.
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
