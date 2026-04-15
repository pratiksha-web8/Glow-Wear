import { useState } from 'react';
import { Filter, Search, ChevronDown } from 'lucide-react';
import ProductCard from '../components/ProductCard.jsx';
import { PRODUCTS } from '../constants.js';

export default function Shop() {
  const [filter, setFilter] = useState({
    category: 'All',
    priceRange: [0, 1000],
    color: 'All',
    fabric: 'All'
  });

  const filteredProducts = PRODUCTS.filter(p => 
    (filter.category === 'All' || p.category === filter.category) &&
    (p.price >= filter.priceRange[0] && p.price <= filter.priceRange[1])
  );

  return (
    <div className="section container" style={{ paddingTop: '120px' }}>
      <div style={{ display: 'flex', gap: '50px' }}>
        {/* Sidebar Filters */}
        <aside style={{ width: '250px', flexShrink: 0 }}>
          <h3 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Filter size={20} /> Filters
          </h3>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '12px', color: '#999' }}>Category</label>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {['All', 'Gowns', 'Dresses', 'Suits', 'Party'].map(cat => (
                  <button 
                    key={cat}
                    onClick={() => setFilter({...filter, category: cat})}
                    style={{ textAlign: 'left', padding: '8px 16px', borderRadius: '8px', background: filter.category === cat ? '#fce4ec' : 'transparent', fontWeight: filter.category === cat ? 'bold' : 'normal' }}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '12px', color: '#999' }}>Price Range</label>
              <input 
                type="range" 
                min="0" 
                max="1000" 
                style={{ width: '100%', accentColor: '#d4af37' }}
                onChange={(e) => setFilter({...filter, priceRange: [0, parseInt(e.target.value)]})}
              />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px', marginTop: '8px', fontWeight: 'bold' }}>
                <span>$0</span>
                <span>${filter.priceRange[1]}</span>
              </div>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '12px', color: '#999' }}>Fabric</label>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {['Silk', 'Cotton', 'Velvet', 'Linen'].map(f => (
                  <button 
                    key={f}
                    style={{ padding: '4px 12px', borderRadius: '50px', border: '1px solid #fce4ec', fontSize: '12px' }}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </aside>

        {/* Product Grid */}
        <main style={{ flex: 1 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '48px' }}>
            <div style={{ position: 'relative', flex: 1, maxWidth: '400px' }}>
              <Search size={20} color="#ccc" style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)' }} />
              <input 
                type="text" 
                placeholder="Search luxury wear..."
                style={{ width: '100%', padding: '12px 12px 12px 48px', borderRadius: '50px', border: '1px solid #fce4ec', outline: 'none' }}
              />
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <span style={{ fontSize: '14px', color: '#999' }}>Sort by:</span>
              <button style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 'bold', fontSize: '14px' }}>
                Popularity <ChevronDown size={16} />
              </button>
            </div>
          </div>

          <div className="card-grid">
            {filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
