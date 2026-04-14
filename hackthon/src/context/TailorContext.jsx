import { createContext, useContext, useState } from 'react';
import { TAILORS as INITIAL_TAILORS } from '../constants.js';

const TailorContext = createContext();

export function TailorProvider({ children }) {
  const [tailors, setTailors] = useState(() => {
    const saved = localStorage.getItem('glow_tailors');
    const initialTailors = saved ? JSON.parse(saved) : INITIAL_TAILORS;
    // Ensure t3 and t4 are present if they were just added to constants
    if (!initialTailors.find(t => t.id === 't3')) {
      return INITIAL_TAILORS;
    }
    return initialTailors;
  });

  const addTailor = (newTailor) => {
    const updated = [
      {
        ...newTailor,
        id: `t-${Date.now()}`,
        rating: 5.0,
        reviews: [],
        isOnline: true,
        isNew: true,
        stats: { completed: 0, received: 0, ongoing: 0 },
        portfolio: [
          'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&q=80&w=400'
        ]
      },
      ...tailors
    ];
    setTailors(updated);
    localStorage.setItem('glow_tailors', JSON.stringify(updated));
  };

  return (
    <TailorContext.Provider value={{ tailors, addTailor }}>
      {children}
    </TailorContext.Provider>
  );
}

export function useTailors() {
  const context = useContext(TailorContext);
  if (!context) {
    throw new Error('useTailors must be used within a TailorProvider');
  }
  return context;
}
