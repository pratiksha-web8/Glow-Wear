import { motion } from 'framer-motion';
import { Package, CheckCircle2, Scissors, Truck, Clock } from 'lucide-react';

const STATUS_STEPS = [
  { id: 'pending', label: 'Pending', icon: Clock },
  { id: 'accepted', label: 'Accepted', icon: CheckCircle2 },
  { id: 'stitching', label: 'Stitching', icon: Scissors },
  { id: 'completed', label: 'Completed', icon: Truck }
];

export default function OrderTracking({ status }) {
  const activeIndex = STATUS_STEPS.findIndex(s => s.id === status);

  return (
    <div style={{ background: 'white', padding: '32px', borderRadius: '30px', boxShadow: '0 20px 50px rgba(0,0,0,0.1)', border: '1px solid #fce4ec' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '48px' }}>
        <h3 style={{ fontSize: '20px', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Package size={24} color="#d4af37" /> Order Status
        </h3>
        <span style={{ fontSize: '12px', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1px', color: '#f8bbd0', background: 'rgba(252, 228, 236, 0.3)', padding: '4px 16px', borderRadius: '50px' }}>
          #GW98231
        </span>
      </div>

      <div style={{ position: 'relative', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ position: 'absolute', top: '50%', left: 0, width: '100%', height: '4px', background: 'rgba(252, 228, 236, 0.1)', transform: 'translateY(-50%)', zIndex: 0 }} />
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${(activeIndex / (STATUS_STEPS.length - 1)) * 100}%` }}
          style={{ position: 'absolute', top: '50%', left: 0, height: '4px', background: '#d4af37', transform: 'translateY(-50%)', zIndex: 0 }}
        />

        {STATUS_STEPS.map((s, idx) => {
          const Icon = s.icon;
          const isDone = idx <= activeIndex;
          const isCurrent = idx === activeIndex;

          return (
            <div key={s.id} style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <motion.div 
                initial={false}
                animate={{ 
                  scale: isCurrent ? 1.2 : 1,
                  backgroundColor: isDone ? '#d4af37' : '#ffffff',
                  color: isDone ? '#ffffff' : '#2d3436'
                }}
                style={{ width: '56px', height: '56px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 10px 20px rgba(0,0,0,0.1)', border: '4px solid', borderColor: isDone ? '#d4af37' : '#fce4ec' }}
              >
                <Icon size={24} />
              </motion.div>
              <div style={{ marginTop: '16px', textAlign: 'center' }}>
                <p style={{ fontSize: '14px', fontWeight: 'bold', color: isDone ? '#2d3436' : '#ccc' }}>{s.label}</p>
                {isCurrent && (
                  <motion.p 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    style={{ fontSize: '10px', color: '#d4af37', fontWeight: 'bold', textTransform: 'uppercase' }}
                  >
                    In Progress
                  </motion.p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
