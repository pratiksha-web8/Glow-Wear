import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../context/CartContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  CreditCard, 
  Smartphone, 
  Building2, 
  CheckCircle2, 
  ArrowLeft, 
  ShieldCheck,
  Lock,
  ChevronRight,
  Scissors,
  Truck
} from 'lucide-react';

export default function Checkout() {
  const { cartItems, cartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [paymentMethod, setPaymentMethod] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [orderId, setOrderId] = useState('');
  const [error, setError] = useState('');

  const [shippingDetails, setShippingDetails] = useState({
    fullName: user?.name || '',
    address: '',
    city: '',
    pincode: ''
  });

  const hiringTailor = location.state?.tailorName;
  const tailoringFee = hiringTailor ? 50 : 0;
  const finalTotal = cartTotal + tailoringFee;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setShippingDetails(prev => ({ ...prev, [name]: value }));
    if (error) setError('');
  };

  const handlePayment = (e) => {
    e.preventDefault();
    
    // Validation
    if (!shippingDetails.fullName || !shippingDetails.address || !shippingDetails.city || !shippingDetails.pincode || !paymentMethod) {
      setError('You have not selected the options');
      return;
    }

    setIsProcessing(true);
    setError('');
    
    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
      setOrderId(`#GW-${Math.floor(Math.random() * 1000000)}`);
      clearCart();
    }, 2500);
  };

  if (isSuccess) {
    return (
      <div className="section container" style={{ paddingTop: '120px', textAlign: 'center', minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          style={{ maxWidth: '500px', background: 'white', padding: '64px', borderRadius: '30px', boxShadow: '0 20px 50px rgba(0,0,0,0.05)', border: '1px solid #fce4ec' }}
        >
          <div style={{ width: '80px', height: '80px', background: '#f0fdf4', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px' }}>
            <CheckCircle2 size={48} color="#16a34a" />
          </div>
          <h1 style={{ fontSize: '32px', fontWeight: 'bold', marginBottom: '16px' }}>Order Confirmed!</h1>
          <p style={{ color: '#666', marginBottom: '32px', lineHeight: '1.6' }}>
            Thank you for choosing Glow Wear. {hiringTailor ? `Master tailor ${hiringTailor} is now working on your custom pieces.` : 'Your luxury pieces are being prepared by our master tailors.'}
          </p>
          <div style={{ background: '#fafafa', padding: '20px', borderRadius: '16px', marginBottom: '32px', textAlign: 'left' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '14px' }}>
              <span style={{ color: '#999' }}>Order ID:</span>
              <span style={{ fontWeight: 'bold' }}>{orderId}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px' }}>
              <span style={{ color: '#999' }}>Delivery:</span>
              <span style={{ fontWeight: 'bold' }}>7-10 Business Days</span>
            </div>
          </div>
          <button 
            onClick={() => navigate('/dashboard?tab=orders')}
            className="btn-premium"
            style={{ width: '100%', background: '#d4af37', color: 'white' }}
          >
            Track Your Order
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="section container" style={{ paddingTop: '120px', minHeight: '100vh' }}>
      <button 
        onClick={() => navigate(-1)}
        style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'none', border: 'none', cursor: 'pointer', color: '#999', marginBottom: '32px', fontWeight: 'bold' }}
      >
        <ArrowLeft size={20} /> Back to Shopping
      </button>

      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '48px' }}>
        {/* Left Side: Payment & Shipping */}
        <div>
          <h2 style={{ fontSize: '32px', fontWeight: 'bold', marginBottom: '32px' }}>Secure Checkout</h2>
          
          <div style={{ background: 'white', borderRadius: '24px', padding: '32px', border: '1px solid #fce4ec', marginBottom: '32px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
              <div style={{ width: '40px', height: '40px', background: '#fce4ec', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <ShieldCheck size={24} color="#f8bbd0" />
              </div>
              <h3 style={{ fontSize: '20px', fontWeight: 'bold' }}>Shipping Details</h3>
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
              <div style={{ gridColumn: 'span 2' }}>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 'bold', marginBottom: '8px', color: '#999', textTransform: 'uppercase' }}>Full Name</label>
                <input 
                  type="text" 
                  name="fullName"
                  value={shippingDetails.fullName} 
                  onChange={handleInputChange}
                  style={{ width: '100%', padding: '14px', borderRadius: '12px', border: '1px solid #eee', outline: 'none' }} 
                />
              </div>
              <div style={{ gridColumn: 'span 2' }}>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 'bold', marginBottom: '8px', color: '#999', textTransform: 'uppercase' }}>Shipping Address</label>
                <input 
                  type="text" 
                  name="address"
                  placeholder="Street Address" 
                  value={shippingDetails.address}
                  onChange={handleInputChange}
                  style={{ width: '100%', padding: '14px', borderRadius: '12px', border: '1px solid #eee', outline: 'none' }} 
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 'bold', marginBottom: '8px', color: '#999', textTransform: 'uppercase' }}>City</label>
                <input 
                  type="text" 
                  name="city"
                  placeholder="City" 
                  value={shippingDetails.city}
                  onChange={handleInputChange}
                  style={{ width: '100%', padding: '14px', borderRadius: '12px', border: '1px solid #eee', outline: 'none' }} 
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 'bold', marginBottom: '8px', color: '#999', textTransform: 'uppercase' }}>Pincode</label>
                <input 
                  type="text" 
                  name="pincode"
                  placeholder="Pincode" 
                  value={shippingDetails.pincode}
                  onChange={handleInputChange}
                  style={{ width: '100%', padding: '14px', borderRadius: '12px', border: '1px solid #eee', outline: 'none' }} 
                />
              </div>
            </div>
          </div>

          <div style={{ background: 'white', borderRadius: '24px', padding: '32px', border: '1px solid #fce4ec' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
              <div style={{ width: '40px', height: '40px', background: '#fce4ec', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Lock size={24} color="#f8bbd0" />
              </div>
              <h3 style={{ fontSize: '20px', fontWeight: 'bold' }}>Payment Method</h3>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {/* Credit/Debit Card */}
              <div 
                onClick={() => { setPaymentMethod('card'); setError(''); }}
                style={{ 
                  padding: '20px', borderRadius: '16px', border: '2px solid', cursor: 'pointer', transition: 'all 0.3s',
                  borderColor: paymentMethod === 'card' ? '#d4af37' : '#eee',
                  background: paymentMethod === 'card' ? '#fffdf5' : 'white'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <div style={{ width: '48px', height: '48px', background: '#eee', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <CreditCard size={24} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <p style={{ fontWeight: 'bold' }}>Credit / Debit Card</p>
                    <p style={{ fontSize: '12px', color: '#999' }}>Visa, Mastercard, AMEX</p>
                  </div>
                  <div style={{ width: '20px', height: '20px', borderRadius: '50%', border: '2px solid #d4af37', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {paymentMethod === 'card' && <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#d4af37' }} />}
                  </div>
                </div>
                
                <AnimatePresence>
                  {paymentMethod === 'card' && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      style={{ overflow: 'hidden', marginTop: '20px' }}
                    >
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                        <div style={{ gridColumn: 'span 2' }}>
                          <input type="text" placeholder="Card Number" style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #eee' }} />
                        </div>
                        <input type="text" placeholder="MM/YY" style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #eee' }} />
                        <input type="text" placeholder="CVV" style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #eee' }} />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* UPI */}
              <div 
                onClick={() => { setPaymentMethod('upi'); setError(''); }}
                style={{ 
                  padding: '20px', borderRadius: '16px', border: '2px solid', cursor: 'pointer', transition: 'all 0.3s',
                  borderColor: paymentMethod === 'upi' ? '#d4af37' : '#eee',
                  background: paymentMethod === 'upi' ? '#fffdf5' : 'white'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <div style={{ width: '48px', height: '48px', background: '#eee', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Smartphone size={24} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <p style={{ fontWeight: 'bold' }}>UPI Payment</p>
                    <p style={{ fontSize: '12px', color: '#999' }}>Google Pay, PhonePe, BHIM</p>
                  </div>
                  <div style={{ width: '20px', height: '20px', borderRadius: '50%', border: '2px solid #d4af37', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {paymentMethod === 'upi' && <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#d4af37' }} />}
                  </div>
                </div>
                {paymentMethod === 'upi' && (
                  <div style={{ marginTop: '20px' }}>
                    <input type="text" placeholder="Enter UPI ID (e.g. user@okaxis)" style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #eee' }} />
                  </div>
                )}
              </div>

              {/* Net Banking */}
              <div 
                onClick={() => { setPaymentMethod('banking'); setError(''); }}
                style={{ 
                  padding: '20px', borderRadius: '16px', border: '2px solid', cursor: 'pointer', transition: 'all 0.3s',
                  borderColor: paymentMethod === 'banking' ? '#d4af37' : '#eee',
                  background: paymentMethod === 'banking' ? '#fffdf5' : 'white'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <div style={{ width: '48px', height: '48px', background: '#eee', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Building2 size={24} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <p style={{ fontWeight: 'bold' }}>Online Banking</p>
                    <p style={{ fontSize: '12px', color: '#999' }}>All major banks supported</p>
                  </div>
                  <div style={{ width: '20px', height: '20px', borderRadius: '50%', border: '2px solid #d4af37', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {paymentMethod === 'banking' && <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#d4af37' }} />}
                  </div>
                </div>
                {paymentMethod === 'banking' && (
                  <div style={{ marginTop: '20px' }}>
                    <select style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #eee', background: 'white' }}>
                      <option>Select your bank</option>
                      <option>State Bank of India</option>
                      <option>HDFC Bank</option>
                      <option>ICICI Bank</option>
                      <option>Axis Bank</option>
                    </select>
                  </div>
                )}
              </div>

              {/* Cash on Delivery */}
              <div 
                onClick={() => { setPaymentMethod('cod'); setError(''); }}
                style={{ 
                  padding: '20px', borderRadius: '16px', border: '2px solid', cursor: 'pointer', transition: 'all 0.3s',
                  borderColor: paymentMethod === 'cod' ? '#d4af37' : '#eee',
                  background: paymentMethod === 'cod' ? '#fffdf5' : 'white'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <div style={{ width: '48px', height: '48px', background: '#eee', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Truck size={24} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <p style={{ fontWeight: 'bold' }}>Cash on Delivery</p>
                    <p style={{ fontSize: '12px', color: '#999' }}>Pay when your order arrives</p>
                  </div>
                  <div style={{ width: '20px', height: '20px', borderRadius: '50%', border: '2px solid #d4af37', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {paymentMethod === 'cod' && <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#d4af37' }} />}
                  </div>
                </div>
                {paymentMethod === 'cod' && (
                  <div style={{ marginTop: '20px', padding: '12px', background: 'rgba(212, 175, 55, 0.1)', borderRadius: '8px', fontSize: '12px', color: '#d4af37' }}>
                    Please keep the exact change ready for the delivery partner.
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Order Summary */}
        <div>
          <div style={{ background: 'white', borderRadius: '24px', padding: '32px', border: '1px solid #fce4ec', position: 'sticky', top: '120px' }}>
            <h3 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '24px' }}>Order Summary</h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '24px' }}>
              {cartItems.map(item => (
                <div key={item.id} style={{ display: 'flex', gap: '12px' }}>
                  <img src={item.image} alt={item.name} style={{ width: '60px', height: '60px', borderRadius: '8px', objectFit: 'cover' }} />
                  <div style={{ flex: 1 }}>
                    <p style={{ fontSize: '14px', fontWeight: 'bold' }}>{item.name}</p>
                    <p style={{ fontSize: '12px', color: '#999' }}>Qty: {item.quantity}</p>
                  </div>
                  <p style={{ fontWeight: 'bold' }}>${(item.price * item.quantity).toFixed(2)}</p>
                </div>
              ))}
            </div>

            <div style={{ borderTop: '1px solid #eee', paddingTop: '20px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px', color: '#666' }}>
                <span>Subtotal</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>
              {hiringTailor && (
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px', color: '#666' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Scissors size={14} />
                    <span>Tailoring Fee ({hiringTailor})</span>
                  </div>
                  <span>${tailoringFee.toFixed(2)}</span>
                </div>
              )}
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px', color: '#666' }}>
                <span>Shipping</span>
                <span style={{ color: '#16a34a', fontWeight: 'bold' }}>FREE</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '18px', fontWeight: 'bold', marginTop: '8px', borderTop: '1px solid #eee', paddingTop: '16px' }}>
                <span>Total</span>
                <span style={{ color: '#d4af37' }}>${finalTotal.toFixed(2)}</span>
              </div>
            </div>

            {error && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                style={{ 
                  background: '#fef2f2', 
                  color: '#dc2626', 
                  padding: '12px', 
                  borderRadius: '8px', 
                  fontSize: '14px', 
                  marginTop: '16px',
                  textAlign: 'center',
                  fontWeight: 'bold',
                  border: '1px solid #fee2e2'
                }}
              >
                {error}
              </motion.div>
            )}

            <button 
              onClick={handlePayment}
              disabled={isProcessing}
              className="btn-premium"
              style={{ width: '100%', background: '#d4af37', color: 'white', marginTop: '32px', height: '56px' }}
            >
              {isProcessing ? (
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div className="spinner" style={{ width: '20px', height: '20px', border: '2px solid white', borderTopColor: 'transparent', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
                  {paymentMethod === 'cod' ? 'Placing Order...' : 'Processing...'}
                </div>
              ) : (
                <>{paymentMethod === 'cod' ? 'Place Order' : 'Pay Now'} <ChevronRight size={20} /></>
              )}
            </button>
            
            <p style={{ textAlign: 'center', fontSize: '12px', color: '#999', marginTop: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px' }}>
              <Lock size={12} /> Secure encrypted transaction
            </p>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
