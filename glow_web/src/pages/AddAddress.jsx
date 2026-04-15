import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { motion } from 'framer-motion';
import { MapPin, ArrowLeft, Save } from 'lucide-react';

export default function AddAddress() {
  const navigate = useNavigate();
  const { addAddress } = useAuth();
  const [formData, setFormData] = useState({
    type: 'Home',
    address: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.address.trim()) {
      alert('Please enter an address');
      return;
    }
    addAddress(formData);
    alert('Address added successfully!');
    navigate('/dashboard?tab=settings');
  };

  return (
    <div className="section container" style={{ paddingTop: '120px', minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        style={{ 
          width: '100%', maxWidth: '500px', background: 'white', padding: '48px', 
          borderRadius: '30px', border: '1px solid #fce4ec', boxShadow: '0 20px 50px rgba(0,0,0,0.05)' 
        }}
      >
        <button 
          onClick={() => navigate(-1)}
          style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'none', border: 'none', color: '#666', cursor: 'pointer', marginBottom: '24px', fontWeight: 'bold' }}
        >
          <ArrowLeft size={20} /> Back
        </button>

        <div style={{ marginBottom: '32px' }}>
          <h2 style={{ fontSize: '32px', fontWeight: 'bold' }}>Add New Address</h2>
          <p style={{ color: '#666', marginTop: '8px' }}>Enter your shipping details below.</p>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '12px', fontWeight: 'bold', marginBottom: '8px', textTransform: 'uppercase', color: '#999' }}>Address Type</label>
            <div style={{ display: 'flex', gap: '12px' }}>
              {['Home', 'Office', 'Other'].map(type => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setFormData({ ...formData, type })}
                  style={{ 
                    flex: 1, padding: '12px', borderRadius: '12px', border: '1px solid', transition: 'all 0.3s', fontWeight: 'bold',
                    borderColor: formData.type === type ? '#d4af37' : '#eee',
                    background: formData.type === type ? '#fff9e6' : 'white',
                    color: formData.type === type ? '#d4af37' : '#666'
                  }}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          <div style={{ position: 'relative' }}>
            <label style={{ display: 'block', fontSize: '12px', fontWeight: 'bold', marginBottom: '8px', textTransform: 'uppercase', color: '#999' }}>Full Address</label>
            <div style={{ position: 'relative' }}>
              <MapPin size={18} color="#999" style={{ position: 'absolute', left: '16px', top: '16px' }} />
              <textarea 
                rows="4"
                placeholder="Enter your complete address with landmark..."
                required
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                style={{ 
                  width: '100%', padding: '14px 14px 14px 44px', borderRadius: '12px', 
                  border: '1px solid #fce4ec', outline: 'none', background: '#fafafa', resize: 'none'
                }}
              />
            </div>
          </div>

          <button 
            type="submit" 
            className="btn-premium"
            style={{ 
              width: '100%', background: '#d4af37', color: 'white', marginTop: '12px',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
              height: '56px'
            }}
          >
            <Save size={20} /> Save Address
          </button>
        </form>
      </motion.div>
    </div>
  );
}
