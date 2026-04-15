import { useState } from 'react';
import { Search, MapPin, Filter, Crown, Check, CreditCard, Smartphone, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import TailorCard from '../components/TailorCard.jsx';
import TailorProfileModal from '../components/TailorProfileModal.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { useTailors } from '../context/TailorContext.jsx';

export default function TailorsPage() {
  const [city, setCity] = useState('All');
  const [selectedTailor, setSelectedTailor] = useState(null);
  const [showPremiumFlow, setShowPremiumFlow] = useState(false);
  const [premiumStep, setPremiumStep] = useState(1); // 1: Details, 2: Payment, 3: Success
  const [paymentMethod, setPaymentMethod] = useState(null);
  const { isPremium, togglePremium, user } = useAuth();
  const { tailors } = useTailors();
  const [viewMode, setViewMode] = useState(isPremium ? 'premium' : 'standard');

  // Filter tailors based on city and premium status
  const filteredTailors = tailors.filter(t => {
    const cityMatch = city === 'All' || t.location === city;
    if (isPremium) {
      return cityMatch && (viewMode === 'premium' ? t.isPremium : !t.isPremium);
    }
    return cityMatch && !t.isPremium;
  });

  const handlePremiumContinue = () => {
    setPremiumStep(2);
  };

  const handlePayment = () => {
    if (!paymentMethod) {
      alert('Please select a payment method');
      return;
    }
    setPremiumStep(3);
    togglePremium(true);
  };

  return (
    <div className="section container" style={{ paddingTop: '120px' }}>
      <div className="section-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
          <h1 className="section-title">
            {isPremium ? (viewMode === 'premium' ? 'Premium Master Tailors' : 'Standard Master Tailors') : 'Our Master Tailors'}
          </h1>
          <p style={{ color: '#999' }}>
            {isPremium 
              ? (viewMode === 'premium' ? 'Exclusive access to our most experienced artisans.' : 'Skilled artisans for everyday elegance.') 
              : 'Skilled artisans ready to bring your designs to life.'}
          </p>
          
          {isPremium && (
            <div style={{ display: 'flex', gap: '8px', marginTop: '16px', background: '#f5f5f5', padding: '4px', borderRadius: '12px', width: 'fit-content' }}>
              <button 
                onClick={() => setViewMode('premium')}
                style={{ 
                  padding: '8px 16px', 
                  borderRadius: '10px', 
                  fontSize: '14px', 
                  fontWeight: 'bold',
                  background: viewMode === 'premium' ? 'white' : 'transparent',
                  color: viewMode === 'premium' ? '#d4af37' : '#666',
                  boxShadow: viewMode === 'premium' ? '0 4px 10px rgba(0,0,0,0.05)' : 'none',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px'
                }}
              >
                <Crown size={16} /> Premium
              </button>
              <button 
                onClick={() => setViewMode('standard')}
                style={{ 
                  padding: '8px 16px', 
                  borderRadius: '10px', 
                  fontSize: '14px', 
                  fontWeight: 'bold',
                  background: viewMode === 'standard' ? 'white' : 'transparent',
                  color: viewMode === 'standard' ? '#ec4899' : '#666',
                  boxShadow: viewMode === 'standard' ? '0 4px 10px rgba(0,0,0,0.05)' : 'none'
                }}
              >
                Standard
              </button>
            </div>
          )}
        </div>
        {!isPremium && (
          <button 
            onClick={() => setShowPremiumFlow(true)}
            className="btn-premium"
            style={{ 
              background: 'linear-gradient(135deg, #d4af37 0%, #f1c40f 100%)', 
              color: 'white', 
              display: 'flex', 
              alignItems: 'center', 
              gap: '8px',
              padding: '12px 24px',
              borderRadius: '12px',
              fontWeight: 'bold',
              boxShadow: '0 10px 20px rgba(212, 175, 55, 0.2)'
            }}
          >
            <Crown size={20} /> Go Premium
          </button>
        )}
      </div>

      <div style={{ display: 'flex', gap: '32px', marginBottom: '48px', marginTop: '32px' }}>
        <div style={{ flex: 1, position: 'relative' }}>
          <Search size={20} color="#ccc" style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)' }} />
          <input 
            type="text" 
            placeholder="Search by name or specialty..."
            style={{ width: '100%', padding: '16px 16px 16px 48px', borderRadius: '16px', border: '1px solid #fce4ec', outline: 'none' }}
          />
        </div>
        <div style={{ display: 'flex', gap: '16px' }}>
          <div style={{ position: 'relative' }}>
            <MapPin size={20} color="#ccc" style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)' }} />
            <select 
              value={city}
              onChange={(e) => setCity(e.target.value)}
              style={{ padding: '16px 40px 16px 48px', borderRadius: '16px', border: '1px solid #fce4ec', outline: 'none', fontWeight: 'bold', appearance: 'none', background: 'white' }}
            >
              <option value="All">All Cities</option>
              <option value="Mumbai">Mumbai</option>
              <option value="Delhi">Delhi</option>
              <option value="Bangalore">Bangalore</option>
            </select>
          </div>
          <button style={{ padding: '16px 24px', borderRadius: '16px', border: '1px solid #fce4ec', display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 'bold' }}>
            <Filter size={20} /> More Filters
          </button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '32px' }}>
        {filteredTailors.map(tailor => (
          <TailorCard 
            key={tailor.id} 
            tailor={tailor} 
            onClick={() => setSelectedTailor(tailor)}
          />
        ))}
      </div>

      {selectedTailor && (
        <TailorProfileModal 
          tailor={selectedTailor} 
          onClose={() => setSelectedTailor(null)} 
        />
      )}

      {/* Premium Flow Modal */}
      <AnimatePresence>
        {showPremiumFlow && (
          <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.8)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              style={{ background: 'white', width: '100%', maxWidth: '500px', borderRadius: '30px', overflow: 'hidden', position: 'relative' }}
            >
              <button 
                onClick={() => setShowPremiumFlow(false)}
                style={{ position: 'absolute', top: '24px', right: '24px', background: '#f5f5f5', border: 'none', borderRadius: '50%', width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', zIndex: 10 }}
              >
                <X size={20} />
              </button>

              {premiumStep === 1 && (
                <div style={{ padding: '40px' }}>
                  <div style={{ textAlign: 'center', marginBottom: '32px' }}>
                    <div style={{ width: '64px', height: '64px', background: '#fff9e6', borderRadius: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px', color: '#d4af37' }}>
                      <Crown size={32} />
                    </div>
                    <h2 style={{ fontSize: '28px', fontWeight: 'bold' }}>Upgrade to Premium</h2>
                    <p style={{ color: '#666', marginTop: '8px' }}>Get exclusive access to top-tier tailors.</p>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '12px', fontWeight: 'bold', marginBottom: '8px', textTransform: 'uppercase', color: '#999' }}>Full Name</label>
                      <input type="text" readOnly value={user?.name || 'Pratiksha Meshram'} style={{ width: '100%', padding: '14px', borderRadius: '12px', border: '1px solid #eee', background: '#f9f9f9' }} />
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: '12px', fontWeight: 'bold', marginBottom: '8px', textTransform: 'uppercase', color: '#999' }}>Email</label>
                      <input type="text" readOnly value={user?.email || 'pratikshameshram186@gmail.com'} style={{ width: '100%', padding: '14px', borderRadius: '12px', border: '1px solid #eee', background: '#f9f9f9' }} />
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: '12px', fontWeight: 'bold', marginBottom: '8px', textTransform: 'uppercase', color: '#999' }}>Phone</label>
                      <input type="text" readOnly value={user?.phone || '+91 98765 43210'} style={{ width: '100%', padding: '14px', borderRadius: '12px', border: '1px solid #eee', background: '#f9f9f9' }} />
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: '12px', fontWeight: 'bold', marginBottom: '8px', textTransform: 'uppercase', color: '#999' }}>Address</label>
                      <input type="text" readOnly value={user?.location || 'Mumbai, Maharashtra'} style={{ width: '100%', padding: '14px', borderRadius: '12px', border: '1px solid #eee', background: '#f9f9f9' }} />
                    </div>
                  </div>

                  <button 
                    onClick={handlePremiumContinue}
                    className="btn-premium"
                    style={{ width: '100%', background: '#d4af37', color: 'white', marginTop: '32px', height: '56px' }}
                  >
                    Continue to Payment
                  </button>
                </div>
              )}

              {premiumStep === 2 && (
                <div style={{ padding: '40px' }}>
                  <div style={{ textAlign: 'center', marginBottom: '32px' }}>
                    <h2 style={{ fontSize: '28px', fontWeight: 'bold' }}>Payment Details</h2>
                    <p style={{ color: '#666', marginTop: '8px' }}>Total Amount: <span style={{ color: '#d4af37', fontWeight: 'bold', fontSize: '20px' }}>₹1999</span></p>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <button 
                      onClick={() => setPaymentMethod('upi')}
                      style={{ 
                        width: '100%', padding: '20px', borderRadius: '16px', border: '2px solid', display: 'flex', alignItems: 'center', gap: '16px', transition: 'all 0.3s',
                        borderColor: paymentMethod === 'upi' ? '#d4af37' : '#eee',
                        background: paymentMethod === 'upi' ? '#fff9e6' : 'white'
                      }}
                    >
                      <div style={{ width: '40px', height: '40px', background: '#f5f5f5', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Smartphone size={20} />
                      </div>
                      <div style={{ textAlign: 'left' }}>
                        <div style={{ fontWeight: 'bold' }}>UPI Payment</div>
                        <div style={{ fontSize: '12px', color: '#999' }}>Pay using GPay, PhonePe, Paytm</div>
                      </div>
                      {paymentMethod === 'upi' && <Check size={20} color="#d4af37" style={{ marginLeft: 'auto' }} />}
                    </button>

                    <button 
                      onClick={() => setPaymentMethod('card')}
                      style={{ 
                        width: '100%', padding: '20px', borderRadius: '16px', border: '2px solid', display: 'flex', alignItems: 'center', gap: '16px', transition: 'all 0.3s',
                        borderColor: paymentMethod === 'card' ? '#d4af37' : '#eee',
                        background: paymentMethod === 'card' ? '#fff9e6' : 'white'
                      }}
                    >
                      <div style={{ width: '40px', height: '40px', background: '#f5f5f5', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <CreditCard size={20} />
                      </div>
                      <div style={{ textAlign: 'left' }}>
                        <div style={{ fontWeight: 'bold' }}>Credit / Debit Card</div>
                        <div style={{ fontSize: '12px', color: '#999' }}>Visa, Mastercard, RuPay</div>
                      </div>
                      {paymentMethod === 'card' && <Check size={20} color="#d4af37" style={{ marginLeft: 'auto' }} />}
                    </button>
                  </div>

                  <button 
                    onClick={handlePayment}
                    className="btn-premium"
                    style={{ width: '100%', background: '#d4af37', color: 'white', marginTop: '32px', height: '56px' }}
                  >
                    Pay ₹1999
                  </button>
                </div>
              )}

              {premiumStep === 3 && (
                <div style={{ padding: '60px 40px', textAlign: 'center' }}>
                  <motion.div 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', damping: 12 }}
                    style={{ width: '80px', height: '80px', background: '#f0fdf4', color: '#16a34a', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px' }}
                  >
                    <Check size={40} />
                  </motion.div>
                  <h2 style={{ fontSize: '32px', fontWeight: 'bold', marginBottom: '16px' }}>Congratulations!</h2>
                  <p style={{ color: '#666', fontSize: '18px', lineHeight: '1.6' }}>
                    You are now on the <span style={{ color: '#d4af37', fontWeight: 'bold' }}>premium side</span> of GLOW WEAR.
                  </p>
                  <p style={{ color: '#999', marginTop: '12px' }}>Enjoy exclusive access to our most experienced tailors.</p>
                  
                  <button 
                    onClick={() => setShowPremiumFlow(false)}
                    className="btn-premium"
                    style={{ width: '100%', background: '#d4af37', color: 'white', marginTop: '40px', height: '56px' }}
                  >
                    Explore Premium Tailors
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
