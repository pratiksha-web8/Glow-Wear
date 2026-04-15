import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';

const SLIDES = Array.from({ length: 25 }, (_, i) => ({
  id: i + 1,
  title: `Luxury Collection ${i + 1}`,
  description: `Experience the elegance of our bespoke ${i % 2 === 0 ? 'Evening Wear' : 'Traditional'} series. Crafted with precision and passion.`,
  image: `https://picsum.photos/seed/glow${i + 1}/1920/1080`
}));

export default function Lookbook() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent(prev => (prev + 1) % SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const next = () => setCurrent(prev => (prev + 1) % SLIDES.length);
  const prev = () => setCurrent(prev => (prev - 1 + SLIDES.length) % SLIDES.length);

  return (
    <section className="section" style={{ padding: '0' }}>
      <div className="lookbook-container">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 1 }}
            style={{ position: 'absolute', inset: 0 }}
          >
            <img 
              src={SLIDES[current].image} 
              alt={SLIDES[current].title} 
              className="lookbook-slide"
              referrerPolicy="no-referrer"
            />
            <div className="lookbook-content">
              <motion.div
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#d4af37', marginBottom: '15px' }}>
                  <Sparkles size={20} />
                  <span style={{ textTransform: 'uppercase', letterSpacing: '3px', fontSize: '12px', fontWeight: 'bold' }}>Exclusive Lookbook</span>
                </div>
                <h2 style={{ fontSize: '64px', marginBottom: '20px', lineHeight: '1' }}>{SLIDES[current].title}</h2>
                <p style={{ fontSize: '18px', opacity: 0.8, marginBottom: '30px' }}>{SLIDES[current].description}</p>
                <button className="btn-premium">View Collection</button>
              </motion.div>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="lookbook-nav">
          <button onClick={prev} className="icon-btn" style={{ background: 'rgba(255,255,255,0.1)', color: 'white' }}>
            <ChevronLeft size={24} />
          </button>
          <button onClick={next} className="icon-btn" style={{ background: 'rgba(255,255,255,0.1)', color: 'white' }}>
            <ChevronRight size={24} />
          </button>
        </div>

        <div style={{ position: 'absolute', bottom: '5%', left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: '8px', zIndex: 10 }}>
          {SLIDES.map((_, i) => (
            <div 
              key={i}
              onClick={() => setCurrent(i)}
              className={`lookbook-dot ${current === i ? 'active' : ''}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
