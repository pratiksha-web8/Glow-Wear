import Hero from '../components/Hero.jsx';
import Lookbook from '../components/Lookbook.jsx';
import ProductCard from '../components/ProductCard.jsx';
import TailorCard from '../components/TailorCard.jsx';
import { PRODUCTS, TAILORS } from '../constants.js';
import { motion } from 'framer-motion';
import { Scissors, Palette, Truck, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="home-page">
      <Hero />
      
      <Lookbook />

      {/* How It Works */}
      <section className="section container">
        <div className="section-header">
          <h2 className="section-title">How It Works</h2>
          <p style={{ color: '#999', maxWidth: '500px', margin: '0 auto' }}>Your dream outfit in three simple steps. Experience the future of fashion.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px' }}>
          {[
            { icon: Palette, title: 'Choose & Design', desc: 'Select your style, fabric, and colors from our curated collection.' },
            { icon: Scissors, title: 'Expert Tailoring', desc: 'Our master tailors bring your vision to life with precision stitching.' },
            { icon: Truck, title: 'Luxury Delivery', desc: 'Receive your custom-fit outfit at your doorstep, ready to glow.' }
          ].map((item, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ y: -10 }}
              style={{ background: 'white', padding: '40px', borderRadius: '30px', textAlign: 'center', boxShadow: '0 10px 30px rgba(0,0,0,0.05)' }}
            >
              <div style={{ width: '64px', height: '64px', background: '#fce4ec', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px' }}>
                <item.icon size={32} color="#f8bbd0" />
              </div>
              <h3 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '16px' }}>{item.title}</h3>
              <p style={{ color: '#666' }}>{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="section" style={{ background: 'white' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '48px' }}>
            <div>
              <h2 className="section-title" style={{ textAlign: 'left' }}>New Arrivals</h2>
              <p style={{ color: '#999' }}>Discover our latest luxury collection.</p>
            </div>
            <Link to="/shop" style={{ color: '#d4af37', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '8px' }}>
              View All Shop <ArrowRight size={20} />
            </Link>
          </div>
          <div className="card-grid">
            {PRODUCTS.slice(0, 4).map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Custom Design Banner */}
      <section className="section container">
        <div style={{ background: '#2d3436', borderRadius: '40px', padding: '80px', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', top: 0, right: 0, width: '50%', height: '100%', opacity: 0.2 }}>
            <img 
              src="https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&q=80&w=1200" 
              alt="Tailoring" 
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>
          <div style={{ position: 'relative', zIndex: 1, maxWidth: '500px' }}>
            <h2 style={{ fontSize: '64px', color: 'white', marginBottom: '32px', lineHeight: 1.1 }}>
              Create Your <br />
              <span style={{ color: '#d4af37', fontStyle: 'italic' }}>Unique</span> Design
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '18px', marginBottom: '48px' }}>
              Step into our virtual atelier. Choose every detail from buttons to linings. 
              Your style, your rules.
            </p>
            <Link to="/design" className="btn-premium" style={{ background: '#d4af37', color: 'white', border: 'none' }}>
              Create Your Design
            </Link>
          </div>
        </div>
      </section>

      {/* Top Tailors */}
      <section className="section container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '48px' }}>
          <div>
            <h2 className="section-title" style={{ textAlign: 'left' }}>Top Rated Tailors</h2>
            <p style={{ color: '#999' }}>Connect with the best artisans in your city.</p>
          </div>
          <Link to="/tailors" style={{ color: '#d4af37', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '8px' }}>
            Find Tailors <ArrowRight size={20} />
          </Link>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '32px' }}>
          {TAILORS.map(tailor => (
            <TailorCard key={tailor.id} tailor={tailor} />
          ))}
        </div>
      </section>
    </div>
  );
}
