import { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('glow_user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [measurements, setMeasurements] = useState(() => {
    const saved = localStorage.getItem('glow_measurements');
    return saved ? JSON.parse(saved) : {
      chest: '38',
      waist: '32',
      shoulder: '18',
      length: '42'
    };
  });

  const [addresses, setAddresses] = useState(() => {
    const saved = localStorage.getItem('glow_addresses');
    return saved ? JSON.parse(saved) : [
      { id: 1, type: 'Home', address: '123, Luxury Lane, Mumbai, MH - 400001' },
      { id: 2, type: 'Office', address: '456, Business Hub, BKC, Mumbai, MH - 400051' }
    ];
  });

  const [isPremium, setIsPremium] = useState(() => {
    return localStorage.getItem('glow_is_premium') === 'true';
  });

  const login = (userData) => {
    setUser(userData);
    localStorage.setItem('glow_user', JSON.stringify(userData));
  };

  const logout = () => {
    setUser(null);
    setIsPremium(false);
    localStorage.removeItem('glow_user');
    localStorage.removeItem('glow_is_premium');
  };

  const updateMeasurements = (newMeasurements) => {
    setMeasurements(newMeasurements);
    localStorage.setItem('glow_measurements', JSON.stringify(newMeasurements));
  };

  const addAddress = (newAddress) => {
    const updated = [...addresses, { ...newAddress, id: Date.now() }];
    setAddresses(updated);
    localStorage.setItem('glow_addresses', JSON.stringify(updated));
  };

  const togglePremium = (status) => {
    setIsPremium(status);
    localStorage.setItem('glow_is_premium', status.toString());
  };

  const isAuthenticated = !!user;

  return (
    <AuthContext.Provider value={{ 
      user, 
      login, 
      logout, 
      isAuthenticated,
      measurements,
      updateMeasurements,
      addresses,
      addAddress,
      isPremium,
      togglePremium
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
