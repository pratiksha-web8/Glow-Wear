import { motion } from 'framer-motion';
import { Star, ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext.jsx';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <motion.div 
      whileHover={{ y: -10 }}
      className="product-card"
    >
      <div style={{ position: 'relative', overflow: 'hidden' }}>
        <img 
          src={product.image} 
          alt={product.name}
          className="card-image"
        />
      </div>
      <div className="card-content">
        <div className="card-header">
          <h3 style={{ fontSize: '18px' }}>{product.name}</h3>
          <span className="price">${product.price}</span>
        </div>
        <p style={{ color: '#999', fontSize: '14px', marginBottom: '15px' }}>{product.category} • {product.fabric}</p>
        <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '14px', marginBottom: '20px' }}>
          <Star size={16} fill="#d4af37" color="#d4af37" />
          <span style={{ fontWeight: '500' }}>{product.rating}</span>
          <span style={{ color: '#ccc' }}>({product.reviews} reviews)</span>
        </div>
        
        <motion.button 
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => addToCart(product)}
          className="btn-premium"
          style={{ 
            width: '100%',
            background: '#d4af37', 
            color: 'white', 
            border: 'none', 
            padding: '12px',
            borderRadius: '12px', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center', 
            gap: '10px',
            cursor: 'pointer', 
            boxShadow: '0 4px 12px rgba(212, 175, 55, 0.2)',
            fontWeight: 'bold'
          }}
        >
          <ShoppingCart size={20} /> Add to Cart
        </motion.button>
      </div>
    </motion.div>
  );
}
