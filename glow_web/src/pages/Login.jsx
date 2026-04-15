import { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { motion } from 'framer-motion';
import { Mail, Lock, Sparkles, ArrowRight } from 'lucide-react';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('user'); // 'user' or 'tailor'
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || (role === 'tailor' ? '/tailor-dashboard' : '/dashboard');

  // --- YE WALA HISSA HUMNE REAL BACKEND SE CONNECT KIYA HAI ---
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Backend API Call (Humne aapka API path use kiya hai)
      const response = await fetch('http://localhost:8080/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password, role }),
      });

      if (response.ok) {
        const userData = await response.json();
        
        // Backend se jo user milega, hum use login context mein daal denge
        // Isse aapka user dashboard par redirect ho jayega
        login(userData); 
        
        navigate(from, { replace: true });
      } else {
        const errorText = await response.text();
        alert("Galti: " + errorText); // "Invalid Email or Password" dikhayega
      }
    } catch (error) {
      console.error("Login error:", error);
      alert("Server connect nahi ho pa raha! Pehle Spring Boot start karein.");
    } finally {
      setLoading(false);
    }
  };
  // ---------------------------------------------------------

  return (
    <div className="section container" style={{ paddingTop: '120px', minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        style={{ 
          width: '100%', maxWidth: '450px', background: 'white', padding: '48px', 
          borderRadius: '30px', border: '1px solid #fce4ec', boxShadow: '0 20px 50px rgba(0,0,0,0.05)' 
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontSize: '24px', fontWeight: 'bold', marginBottom: '12px' }}>
            <Sparkles color="#f8bbd0" />
            <span>Glow <span style={{ color: '#d4af37' }}>Wear</span></span>
          </div>
          <h2 style={{ fontSize: '32px', fontWeight: 'bold' }}>Welcome Back</h2>
          <p style={{ color: '#666', marginTop: '8px' }}>Login to access your custom designs and orders.</p>
        </div>

        {/* Role Switcher (Keeping your same design) */}
        <div style={{ display: 'flex', background: '#f5f5f5', borderRadius: '12px', padding: '4px', marginBottom: '24px' }}>
          <button 
            type="button"
            onClick={() => setRole('user')}
            style={{ 
              flex: 1, padding: '10px', borderRadius: '8px', border: 'none', cursor: 'pointer',
              background: role === 'user' ? 'white' : 'transparent',
              fontWeight: role === 'user' ? 'bold' : 'normal',
              boxShadow: role === 'user' ? '0 2px 10px rgba(0,0,0,0.05)' : 'none',
              transition: 'all 0.3s'
            }}
          >
            User Login
          </button>
          <button 
            type="button"
            onClick={() => setRole('tailor')}
            style={{ 
              flex: 1, padding: '10px', borderRadius: '8px', border: 'none', cursor: 'pointer',
              background: role === 'tailor' ? 'white' : 'transparent',
              fontWeight: role === 'tailor' ? 'bold' : 'normal',
              boxShadow: role === 'tailor' ? '0 2px 10px rgba(0,0,0,0.05)' : 'none',
              transition: 'all 0.3s'
            }}
          >
            Tailor Login
          </button>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ position: 'relative' }}>
            <Mail size={20} color="#999" style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)' }} />
            <input 
              type="email" 
              placeholder="Email Address"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{ 
                width: '100%', padding: '16px 16px 16px 48px', borderRadius: '12px', 
                border: '1px solid #fce4ec', outline: 'none', background: '#fafafa' 
              }}
            />
          </div>
          <div style={{ position: 'relative' }}>
            <Lock size={20} color="#999" style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)' }} />
            <input 
              type="password" 
              placeholder="Password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{ 
                width: '100%', padding: '16px 16px 16px 48px', borderRadius: '12px', 
                border: '1px solid #fce4ec', outline: 'none', background: '#fafafa' 
              }}
            />
          </div>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
              <input type="checkbox" /> Remember me
            </label>
            <a href="#" style={{ color: '#d4af37', fontWeight: '600' }}>Forgot Password?</a>
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="btn-premium"
            style={{ 
              width: '100%', background: '#d4af37', color: 'white', marginTop: '12px',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
              padding: '14px', borderRadius: '12px', border: 'none', cursor: 'pointer'
            }}
          >
            {loading ? 'Logging in...' : (
              <>
                Login <ArrowRight size={20} />
              </>
            )}
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: '32px', fontSize: '14px', color: '#666' }}>
          Don&apos;t have an account? <Link to="/signup" style={{ color: '#d4af37', fontWeight: 'bold' }}>Sign Up</Link>
        </div>
      </motion.div>
    </div>
  );
}