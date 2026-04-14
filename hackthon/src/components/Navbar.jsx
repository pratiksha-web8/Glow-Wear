import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Menu, Sparkles, Bell, X, Plus, Minus, MessageCircle, LogOut } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../context/CartContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import NotificationPanel from './NotificationPanel.jsx';
import ChatWindow from './ChatWindow.jsx';

export default function Navbar() {
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const { cartItems, cartCount, cartTotal, removeFromCart, updateQuantity, isCartOpen, setIsCartOpen } = useCart();
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="container nav-content">
        <Link to="/" className="logo">
          <Sparkles color="#f8bbd0" />
          <span>Glow <span style={{ color: '#d4af37' }}>Wear</span></span>
        </Link>

        <div className="nav-links">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/shop" className="nav-link">Shop</Link>
          <Link to="/design" className="nav-link">Design Your Own</Link>
          <Link to="/tailors" className="nav-link">Tailors</Link>
          {user && user.role === 'tailor' && (
            <Link to="/tailor-dashboard" className="nav-link" style={{ color: '#d4af37' }}>Tailor Panel</Link>
          )}
        </div>

        <div className="nav-actions">
          <button onClick={() => setIsNotifOpen(true)} className="icon-btn">
            <Bell size={24} />
            <span className="badge">3</span>
          </button>
          <button onClick={() => setIsChatOpen(true)} className="icon-btn">
            <MessageCircle size={24} />
          </button>
          <button onClick={() => setIsCartOpen(true)} className="icon-btn">
            <ShoppingCart size={24} />
            {cartCount > 0 && <span className="badge">{cartCount}</span>}
          </button>
          
          {isAuthenticated ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <Link to="/dashboard?tab=profile" className="icon-btn" style={{ padding: 0, overflow: 'hidden', borderRadius: '50%', width: '32px', height: '32px', border: '2px solid #fce4ec' }}>
                <img src={user.avatar} alt="Profile" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </Link>
              <button onClick={handleLogout} className="icon-btn" title="Logout">
                <LogOut size={20} color="#ff4444" />
              </button>
            </div>
          ) : (
            <Link to="/login" className="btn-premium" style={{ padding: '8px 20px', fontSize: '14px' }}>
              Login
            </Link>
          )}
          
          <button className="mobile-menu-btn" style={{ display: 'none' }}>
            <Menu size={24} />
          </button>
        </div>
      </div>

      <NotificationPanel isOpen={isNotifOpen} onClose={() => setIsNotifOpen(false)} />
      
      {/* Cart Drawer */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 1000 }}
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              style={{ 
                position: 'fixed', right: 0, top: 0, bottom: 0, width: '100%', maxWidth: '400px', 
                background: 'white', zIndex: 1001, display: 'flex', flexDirection: 'column',
                boxShadow: '-10px 0 30px rgba(0,0,0,0.1)'
              }}
            >
              <div style={{ padding: '20px', borderBottom: '1px solid #eee', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <h2 style={{ fontSize: '20px', fontWeight: '600' }}>Your Cart</h2>
                <button onClick={() => setIsCartOpen(false)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                  <X size={24} />
                </button>
              </div>

              <div style={{ flex: 1, overflowY: 'auto', padding: '20px' }}>
                {cartItems.length === 0 ? (
                  <div style={{ textAlign: 'center', marginTop: '50px', color: '#999' }}>
                    <ShoppingCart size={48} style={{ marginBottom: '20px', opacity: 0.3 }} />
                    <p>Your cart is empty</p>
                  </div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    {cartItems.map((item) => (
                      <div key={item.id} style={{ display: 'flex', gap: '15px' }}>
                        <img src={item.image} alt={item.name} style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '8px' }} />
                        <div style={{ flex: 1 }}>
                          <h4 style={{ fontSize: '16px', marginBottom: '4px' }}>{item.name}</h4>
                          <p style={{ color: '#d4af37', fontWeight: 'bold', marginBottom: '8px' }}>${item.price}</p>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', border: '1px solid #eee', borderRadius: '4px' }}>
                              <button onClick={() => updateQuantity(item.id, -1)} style={{ padding: '4px', background: 'none', border: 'none', cursor: 'pointer' }}><Minus size={14} /></button>
                              <span style={{ padding: '0 8px', fontSize: '14px' }}>{item.quantity}</span>
                              <button onClick={() => updateQuantity(item.id, 1)} style={{ padding: '4px', background: 'none', border: 'none', cursor: 'pointer' }}><Plus size={14} /></button>
                            </div>
                            <button onClick={() => removeFromCart(item.id)} style={{ color: '#ff4444', fontSize: '12px', background: 'none', border: 'none', cursor: 'pointer' }}>Remove</button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {cartItems.length > 0 && (
                <div style={{ padding: '20px', borderTop: '1px solid #eee', background: '#fafafa' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
                    <span style={{ color: '#666' }}>Subtotal</span>
                    <span style={{ fontSize: '18px', fontWeight: 'bold' }}>${cartTotal.toFixed(2)}</span>
                  </div>
                  <button 
                    onClick={() => {
                      setIsCartOpen(false);
                      navigate('/checkout');
                    }}
                    className="btn-primary" 
                    style={{ width: '100%', background: '#d4af37', color: 'white', border: 'none', padding: '16px', borderRadius: '12px', fontWeight: 'bold', cursor: 'pointer' }}
                  >
                    Checkout Now
                  </button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Chat Modal */}
      <AnimatePresence>
        {isChatOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsChatOpen(false)}
              style={{ 
                position: 'fixed', inset: 0, zIndex: 1001, 
                background: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(8px)' 
              }}
            />
            <div style={{ 
              position: 'fixed', inset: 0, zIndex: 1002, 
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              padding: '20px', pointerEvents: 'none'
            }}>
              <motion.div 
                initial={{ scale: 0.9, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.9, opacity: 0, y: 20 }}
                style={{ 
                  width: '100%', maxWidth: '500px', height: '80vh', 
                  maxHeight: '700px', pointerEvents: 'auto'
                }}
              >
                <ChatWindow onClose={() => setIsChatOpen(false)} />
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
}
