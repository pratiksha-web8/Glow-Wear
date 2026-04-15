import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, User, Phone, Sparkles, ArrowRight } from 'lucide-react';
// useTailors ki abhi mock ke liye zarurat nahi padegi agar data DB se aayega

export default function Signup() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: '',
    role: 'user' // 'user' or 'tailor'
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // --- REAL BACKEND CONNECTION LOGIC ---
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    // Backend expects 'fullName', so we combine first and last name
    const signupData = {
      fullName: `${formData.firstName} ${formData.lastName}`,
      email: formData.email,
      password: formData.password,
      role: formData.role.toUpperCase(), // Backend usually prefers uppercase (USER/TAILOR)
      phoneNumber: formData.phone
    };

    try {
      const response = await fetch('http://localhost:8080/api/auth/signup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(signupData),
      });

      if (response.ok) {
        alert('Account created successfully! Please login.');
        navigate('/login');
      } else {
        const errorMsg = await response.text();
        alert("Error: " + errorMsg);
      }
    } catch (error) {
      console.error("Signup error:", error);
      alert("Server connect nahi ho pa raha. Check karein ki Spring Boot chal raha hai.");
    } finally {
      setLoading(false);
    }
  };
  // ---------------------------------------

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
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontSize: '24px', fontWeight: 'bold', marginBottom: '12px' }}>
            <Sparkles color="#f8bbd0" />
            <span>Glow <span style={{ color: '#d4af37' }}>Wear</span></span>
          </div>
          <h2 style={{ fontSize: '32px', fontWeight: 'bold' }}>Create Account</h2>
          <p style={{ color: '#666', marginTop: '8px' }}>Join our community of luxury fashion lovers.</p>
        </div>

        {/* Role Selector */}
        <div style={{ display: 'flex', background: '#f5f5f5', borderRadius: '12px', padding: '4px', marginBottom: '24px' }}>
          <button 
            type="button"
            onClick={() => setFormData(prev => ({ ...prev, role: 'user' }))}
            style={{ 
              flex: 1, padding: '10px', borderRadius: '8px', border: 'none', cursor: 'pointer',
              background: formData.role === 'user' ? 'white' : 'transparent',
              fontWeight: formData.role === 'user' ? 'bold' : 'normal',
              boxShadow: formData.role === 'user' ? '0 2px 10px rgba(0,0,0,0.05)' : 'none',
              transition: 'all 0.3s'
            }}
          >
            User Signup
          </button>
          <button 
            type="button"
            onClick={() => setFormData(prev => ({ ...prev, role: 'tailor' }))}
            style={{ 
              flex: 1, padding: '10px', borderRadius: '8px', border: 'none', cursor: 'pointer',
              background: formData.role === 'tailor' ? 'white' : 'transparent',
              fontWeight: formData.role === 'tailor' ? 'bold' : 'normal',
              boxShadow: formData.role === 'tailor' ? '0 2px 10px rgba(0,0,0,0.05)' : 'none',
              transition: 'all 0.3s'
            }}
          >
            Tailor Signup
          </button>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div style={{ position: 'relative' }}>
              <User size={18} color="#999" style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)' }} />
              <input 
                type="text" 
                name="firstName"
                placeholder="First Name"
                required
                value={formData.firstName}
                onChange={handleChange}
                style={{ width: '100%', padding: '14px 14px 14px 44px', borderRadius: '12px', border: '1px solid #fce4ec', outline: 'none', background: '#fafafa' }}
              />
            </div>
            <div style={{ position: 'relative' }}>
              <User size={18} color="#999" style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)' }} />
              <input 
                type="text" 
                name="lastName"
                placeholder="Last Name"
                required
                value={formData.lastName}
                onChange={handleChange}
                style={{ width: '100%', padding: '14px 14px 14px 44px', borderRadius: '12px', border: '1px solid #fce4ec', outline: 'none', background: '#fafafa' }}
              />
            </div>
          </div>

          <div style={{ position: 'relative' }}>
            <Mail size={18} color="#999" style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)' }} />
            <input 
              type="email" 
              name="email"
              placeholder="Gmail Address"
              required
              value={formData.email}
              onChange={handleChange}
              style={{ width: '100%', padding: '14px 14px 14px 44px', borderRadius: '12px', border: '1px solid #fce4ec', outline: 'none', background: '#fafafa' }}
            />
          </div>

          <div style={{ position: 'relative' }}>
            <Phone size={18} color="#999" style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)' }} />
            <input 
              type="tel" 
              name="phone"
              placeholder="Phone Number"
              required
              value={formData.phone}
              onChange={handleChange}
              style={{ width: '100%', padding: '14px 14px 14px 44px', borderRadius: '12px', border: '1px solid #fce4ec', outline: 'none', background: '#fafafa' }}
            />
          </div>

          <div style={{ position: 'relative' }}>
            <Lock size={18} color="#999" style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)' }} />
            <input 
              type="password" 
              name="password"
              placeholder="Create Password"
              required
              value={formData.password}
              onChange={handleChange}
              style={{ width: '100%', padding: '14px 14px 14px 44px', borderRadius: '12px', border: '1px solid #fce4ec', outline: 'none', background: '#fafafa' }}
            />
          </div>
          
          <button 
            type="submit" 
            disabled={loading}
            className="btn-premium"
            style={{ 
              width: '100%', background: '#d4af37', color: 'white', marginTop: '12px',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
              height: '56px', borderRadius: '12px', border: 'none', cursor: 'pointer', fontWeight: 'bold'
            }}
          >
            {loading ? 'Creating Account...' : (
              <>
                Sign Up <ArrowRight size={20} />
              </>
            )}
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: '32px', fontSize: '14px', color: '#666' }}>
          Already have an account? <Link to="/login" style={{ color: '#d4af37', fontWeight: 'bold' }}>Login</Link>
        </div>
      </motion.div>
    </div>
  );
}