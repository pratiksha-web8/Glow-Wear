import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Ruler, Palette, Scissors, Image as ImageIcon, Package, CheckCircle, Truck, Clock } from 'lucide-react';

export default function TailorDashboard() {
  const [designs, setDesigns] = useState([]);
  const [loading, setLoading] = useState(true);

  // Mock statistics for the tailor
  const stats = [
    { label: 'Orders Got', value: 12, icon: <Package size={24} />, color: '#d4af37', bg: 'rgba(212, 175, 55, 0.1)' },
    { label: 'Completed', value: 8, icon: <CheckCircle size={24} />, color: '#22c55e', bg: 'rgba(34, 197, 94, 0.1)' },
    { label: 'On Road', value: 3, icon: <Clock size={24} />, color: '#3b82f6', bg: 'rgba(59, 130, 246, 0.1)' },
    { label: 'Delivered', value: 45, icon: <Truck size={24} />, color: '#f8bbd0', bg: 'rgba(248, 187, 208, 0.1)' },
  ];

  const fetchDesigns = () => {
    fetch('/api/designs')
      .then(res => res.json())
      .then(data => {
        setDesigns(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching designs:', err);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchDesigns();
  }, []);

  return (
    <div className="section container" style={{ paddingTop: '120px' }}>
      <div style={{ marginBottom: '48px' }}>
        <h1 style={{ fontSize: '48px', fontWeight: 'bold', marginBottom: '16px' }}>Tailor Workspace</h1>
        <p style={{ color: '#666' }}>Review and manage custom design requests from your clients.</p>
      </div>

      {/* Statistics Section */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '24px', marginBottom: '64px' }}>
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            style={{ 
              background: 'white', padding: '32px', borderRadius: '30px', 
              boxShadow: '0 10px 30px rgba(0,0,0,0.05)', border: '1px solid #fce4ec',
              display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center'
            }}
          >
            <div style={{ 
              width: '64px', height: '64px', borderRadius: '20px', background: stat.bg, 
              display: 'flex', alignItems: 'center', justifyContent: 'center', color: stat.color,
              marginBottom: '20px'
            }}>
              {stat.icon}
            </div>
            <h4 style={{ fontSize: '32px', fontWeight: 'bold', marginBottom: '4px' }}>{stat.value}</h4>
            <p style={{ color: '#999', fontSize: '14px', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1px' }}>{stat.label}</p>
          </motion.div>
        ))}
      </div>

      <div style={{ marginBottom: '32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2 style={{ fontSize: '24px', fontWeight: 'bold' }}>New Design Requests</h2>
        <div style={{ background: '#fce4ec', color: '#f8bbd0', padding: '8px 16px', borderRadius: '50px', fontSize: '14px', fontWeight: 'bold' }}>
          {designs.length} Pending
        </div>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '100px' }}>Loading designs...</div>
      ) : designs.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '100px', background: 'white', borderRadius: '30px', border: '1px solid #fce4ec' }}>
          <Scissors size={64} color="#ccc" style={{ marginBottom: '24px' }} />
          <h3>No design requests yet.</h3>
          <p>Clients&apos; custom designs will appear here.</p>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(400px, 1fr))', gap: '32px' }}>
          {designs.map((design) => (
            <motion.div
              key={design.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              style={{ background: 'white', borderRadius: '30px', overflow: 'hidden', boxShadow: '0 10px 30px rgba(0,0,0,0.05)', border: '1px solid #fce4ec' }}
            >
              <div style={{ height: '250px', background: '#f5f5f5', position: 'relative' }}>
                {design.reference ? (
                  <img src={design.reference} alt="Reference" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', color: '#ccc' }}>
                    <ImageIcon size={48} />
                    <span>No reference image</span>
                  </div>
                )}
                <div style={{ position: 'absolute', top: '20px', right: '20px', background: '#d4af37', color: 'white', padding: '8px 16px', borderRadius: '50px', fontSize: '12px', fontWeight: 'bold', textTransform: 'uppercase' }}>
                  {design.status}
                </div>
              </div>

              <div style={{ padding: '32px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                  <h3 style={{ fontSize: '24px', fontWeight: 'bold' }}>{design.category} Request</h3>
                  <span style={{ color: '#999', fontSize: '12px' }}>{new Date(design.createdAt).toLocaleDateString()}</span>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '32px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <Palette size={20} color="#d4af37" />
                    <div>
                      <p style={{ fontSize: '10px', color: '#999', textTransform: 'uppercase' }}>Fabric & Color</p>
                      <p style={{ fontWeight: 'bold' }}>{design.fabric} / {design.color}</p>
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <Ruler size={20} color="#d4af37" />
                    <div>
                      <p style={{ fontSize: '10px', color: '#999', textTransform: 'uppercase' }}>Measurements</p>
                      <p style={{ fontWeight: 'bold' }}>Provided</p>
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '12px' }}>
                  <button style={{ flex: 1, padding: '12px', background: '#fce4ec', color: '#f8bbd0', borderRadius: '12px', fontWeight: 'bold' }}>
                    Accept
                  </button>
                  <button style={{ flex: 1, padding: '12px', background: '#2d3436', color: 'white', borderRadius: '12px', fontWeight: 'bold' }}>
                    Message Client
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
