import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { Check, ArrowRight, ArrowLeft, Upload, Ruler, Palette, Scissors, X, FileImage } from 'lucide-react';

const STEPS = [
  { id: 1, title: 'Category', icon: Scissors },
  { id: 2, title: 'Fabric & Color', icon: Palette },
  { id: 3, title: 'Measurements', icon: Ruler },
  { id: 4, title: 'Reference', icon: Upload }
];

export default function CustomDesignFlow() {
  const [step, setStep] = useState(1);
  const fileInputRef = useRef(null);
  const navigate = useNavigate();
  const { measurements, updateMeasurements } = useAuth();
  const [design, setDesign] = useState({
    category: '',
    fabric: '',
    color: '',
    reference: null,
    referencePreview: null
  });

  const nextStep = () => setStep(s => Math.min(s + 1, 4));
  const prevStep = () => setStep(s => Math.max(s - 1, 1));

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setDesign({
          ...design,
          reference: file,
          referencePreview: reader.result
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const removeFile = (e) => {
    e.stopPropagation();
    setDesign({
      ...design,
      reference: null,
      referencePreview: null
    });
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const submitDesign = async () => {
    try {
      const response = await fetch('/api/designs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...design,
          measurements,
          // In a real app, we'd upload the file to storage first and send the URL
          // For this demo, we'll send the base64 preview
          reference: design.referencePreview 
        })
      });
      
      if (response.ok) {
        alert('Design submitted successfully! Now choose a tailor to bring it to life.');
        setStep(1);
        setDesign({
          category: '',
          fabric: '',
          color: '',
          reference: null,
          referencePreview: null
        });
        navigate('/tailors');
      }
    } catch (error) {
      console.error('Error submitting design:', error);
      alert('Failed to submit design. Please try again.');
    }
  };

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', background: 'white', borderRadius: '30px', boxShadow: '0 20px 50px rgba(0,0,0,0.1)', overflow: 'hidden' }}>
      <div style={{ background: 'rgba(252, 228, 236, 0.3)', padding: '32px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'relative' }}>
          <div style={{ position: 'absolute', top: '50%', left: 0, width: '100%', height: '4px', background: 'rgba(255,255,255,0.5)', transform: 'translateY(-50%)', zIndex: 0 }} />
          {STEPS.map((s) => {
            const Icon = s.icon;
            const isActive = step >= s.id;
            return (
              <div key={s.id} style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <div style={{ 
                  width: '48px', height: '48px', borderRadius: '50%', transition: 'all 0.5s',
                  background: isActive ? '#d4af37' : 'white',
                  color: isActive ? 'white' : '#ccc',
                  display: 'flex', alignItems: 'center', justifyContent: 'center'
                }}>
                  {step > s.id ? <Check size={24} /> : <Icon size={24} />}
                </div>
                <span style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '1px', marginTop: '8px', fontWeight: 'bold', color: isActive ? '#2d3436' : '#ccc' }}>
                  {s.title}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <div style={{ padding: '48px', minHeight: '400px' }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            {step === 1 && (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: '24px' }}>
                {['Gown', 'Suit', 'Dress', 'Lehenga', 'Shirt', 'Trousers'].map(cat => (
                  <button
                    key={cat}
                    onClick={() => { setDesign({ ...design, category: cat }); nextStep(); }}
                    style={{ 
                      padding: '32px', borderRadius: '16px', border: '2px solid', transition: 'all 0.3s',
                      borderColor: design.category === cat ? '#d4af37' : '#fce4ec',
                      background: design.category === cat ? 'rgba(252, 228, 236, 0.3)' : 'white'
                    }}
                  >
                    <span style={{ fontSize: '18px', fontWeight: 'bold' }}>{cat}</span>
                  </button>
                ))}
              </div>
            )}

            {step === 2 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
                <div>
                  <h3 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '16px' }}>Choose Fabric</h3>
                  <div style={{ display: 'flex', gap: '16px' }}>
                    {['Silk', 'Cotton', 'Velvet', 'Linen'].map(f => (
                      <button 
                        key={f}
                        onClick={() => setDesign({...design, fabric: f})}
                        style={{ padding: '12px 24px', borderRadius: '50px', border: '1px solid #ddd', background: design.fabric === f ? '#d4af37' : 'white', color: design.fabric === f ? 'white' : 'inherit' }}
                      >
                        {f}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '16px' }}>Choose Color</h3>
                  <div style={{ display: 'flex', gap: '16px' }}>
                    {['#fce4ec', '#fff3e0', '#f3e5f5', '#2d3436'].map(c => (
                      <button 
                        key={c}
                        onClick={() => setDesign({...design, color: c})}
                        style={{ width: '48px', height: '48px', borderRadius: '50%', border: '4px solid', borderColor: design.color === c ? '#d4af37' : '#white', backgroundColor: c, boxShadow: '0 4px 10px rgba(0,0,0,0.1)' }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            )}

            {step === 3 && (
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
                {['Chest', 'Waist', 'Shoulder', 'Length'].map(m => (
                  <div key={m}>
                    <label style={{ display: 'block', fontSize: '12px', fontWeight: 'bold', marginBottom: '8px', textTransform: 'uppercase' }}>{m} (inches)</label>
                    <input 
                      type="number" 
                      value={measurements[m.toLowerCase()] || ''}
                      onChange={(e) => updateMeasurements({
                        ...measurements,
                        [m.toLowerCase()]: e.target.value
                      })}
                      style={{ width: '100%', padding: '16px', borderRadius: '12px', border: '1px solid #fce4ec', outline: 'none' }}
                      placeholder="Enter value"
                    />
                  </div>
                ))}
              </div>
            )}

            {step === 4 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                <h3 style={{ fontSize: '24px', fontWeight: 'bold', textAlign: 'center' }}>Reference Style (Optional)</h3>
                <div 
                  onClick={() => fileInputRef.current?.click()}
                  style={{ 
                    display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', 
                    border: '4px dashed #fce4ec', borderRadius: '24px', padding: '48px',
                    cursor: 'pointer', transition: 'all 0.3s',
                    background: design.referencePreview ? 'rgba(252, 228, 236, 0.1)' : 'transparent',
                    position: 'relative',
                    minHeight: '300px'
                  }}
                >
                  <input 
                    type="file" 
                    ref={fileInputRef} 
                    onChange={handleFileChange} 
                    accept="image/*" 
                    style={{ display: 'none' }} 
                  />
                  
                  {design.referencePreview ? (
                    <div style={{ position: 'relative', width: '100%', maxWidth: '300px' }}>
                      <img 
                        src={design.referencePreview} 
                        alt="Reference" 
                        style={{ width: '100%', borderRadius: '16px', boxShadow: '0 10px 20px rgba(0,0,0,0.1)' }} 
                      />
                      <button 
                        onClick={removeFile}
                        style={{ 
                          position: 'absolute', top: '-10px', right: '-10px', 
                          background: '#ff4444', color: 'white', border: 'none', 
                          borderRadius: '50%', width: '32px', height: '32px', 
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          boxShadow: '0 4px 10px rgba(0,0,0,0.2)'
                        }}
                      >
                        <X size={18} />
                      </button>
                    </div>
                  ) : (
                    <>
                      <div style={{ width: '80px', height: '80px', background: '#fce4ec', borderRadius: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '20px' }}>
                        <Upload size={40} color="#f8bbd0" />
                      </div>
                      <p style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '8px' }}>Upload Reference Image</p>
                      <p style={{ color: '#999', marginBottom: '24px', textAlign: 'center' }}>Have a specific design in mind? <br/> Upload a photo and we&apos;ll match it (Optional).</p>
                      <button className="btn-premium" type="button">Select File</button>
                    </>
                  )}
                </div>
                
                {design.referencePreview && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '16px', background: '#f0fdf4', borderRadius: '12px', border: '1px solid #bcf0da' }}>
                    <FileImage size={24} color="#16a34a" />
                    <span style={{ fontSize: '14px', color: '#16a34a', fontWeight: '500' }}>Image uploaded successfully!</span>
                  </div>
                )}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      <div style={{ padding: '32px', background: '#fafafa', borderTop: '1px solid #fce4ec', display: 'flex', justifyContent: 'space-between' }}>
        <button 
          onClick={prevStep}
          disabled={step === 1}
          style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 'bold', opacity: step === 1 ? 0 : 0.5 }}
        >
          <ArrowLeft size={20} /> Back
        </button>
        {step < 4 ? (
          <button 
            onClick={nextStep}
            className="btn-premium"
          >
            Continue <ArrowRight size={20} />
          </button>
        ) : (
          <button 
            onClick={submitDesign}
            className="btn-premium" 
            style={{ background: '#d4af37', color: 'white' }}
          >
            Submit Design
          </button>
        )}
      </div>
    </div>
  );
}
