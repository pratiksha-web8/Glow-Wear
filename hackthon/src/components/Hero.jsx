import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-grid">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="hero-title">
              Not Finding Your <br />
              <span style={{ color: '#d4af37', fontStyle: 'italic' }}>Perfect</span> Outfit?
            </h1>
            <p className="hero-desc">
              Design it yourself with our premium custom tailoring platform. 
              Luxury fabrics, expert tailors, and your unique vision.
            </p>
            <div className="btn-group">
              <Link to="/design" className="btn-premium">
                Start Designing <ArrowRight size={20} />
              </Link>
              <Link to="/shop" className="btn-secondary" style={{ padding: '12px 32px', borderRadius: '50px', border: '1px solid #ddd' }}>
                Explore Shop
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="hero-image-container"
          >
            <img 
              src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=1200" 
              alt="Luxury Fashion" 
              className="hero-image"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
