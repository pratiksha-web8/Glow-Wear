import { Link } from 'react-router-dom';
import { Sparkles, Instagram, Twitter, Facebook } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link to="/" className="logo" style={{ marginBottom: '24px' }}>
              <Sparkles size={32} color="#f8bbd0" />
              <span>Glow <span style={{ color: '#d4af37' }}>Wear</span></span>
            </Link>
            <p style={{ color: '#999', fontSize: '14px' }}>
              Premium custom tailoring and luxury fashion platform. 
              Elevate your style with our expert artisans.
            </p>
          </div>
          
          <div>
            <h4 className="footer-title">Shop</h4>
            <ul className="footer-links">
              <li><Link to="/shop">New Arrivals</Link></li>
              <li><Link to="/shop">Gowns</Link></li>
              <li><Link to="/shop">Suits</Link></li>
              <li><Link to="/shop">Accessories</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="footer-title">Company</h4>
            <ul className="footer-links">
              <li><a href="#">About Us</a></li>
              <li><a href="#">Careers</a></li>
              <li><a href="#">Terms of Service</a></li>
              <li><a href="#">Privacy Policy</a></li>
            </ul>
          </div>

          <div>
            <h4 className="footer-title">Follow Us</h4>
            <div style={{ display: 'flex', gap: '16px' }}>
              <a href="#" style={{ padding: '12px', background: '#fce4ec', borderRadius: '50%' }}><Instagram size={20} /></a>
              <a href="#" style={{ padding: '12px', background: '#fce4ec', borderRadius: '50%' }}><Twitter size={20} /></a>
              <a href="#" style={{ padding: '12px', background: '#fce4ec', borderRadius: '50%' }}><Facebook size={20} /></a>
            </div>
          </div>
        </div>
        
        <div style={{ textAlign: 'center', borderTop: '1px solid #fce4ec', paddingTop: '40px' }}>
          <p style={{ fontSize: '12px', color: '#ccc', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1px' }}>
            © 2024 Glow Wear Luxury Fashion. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
