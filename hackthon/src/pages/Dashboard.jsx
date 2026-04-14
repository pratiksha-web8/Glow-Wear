import { useState, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { motion } from 'framer-motion';
import { 
  LayoutDashboard, 
  ShoppingBag, 
  MessageSquare, 
  Settings, 
  TrendingUp, 
  DollarSign, 
  Bell,
  User as UserIcon,
  Camera,
  Save,
  LogOut,
  Globe,
  MapPin,
  Ruler,
  BellRing,
  UserCog,
  ChevronRight
} from 'lucide-react';
import OrderTracking from '../components/OrderTracking.jsx';
import ChatWindow from '../components/ChatWindow.jsx';
import { MOCK_ORDERS } from '../constants.js';

export default function Dashboard() {
  const location = useLocation();
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  const { logout, measurements, updateMeasurements, addresses } = useAuth();
  
  const params = new URLSearchParams(location.search);
  const activeTab = params.get('tab') || 'overview';

  const setActiveTab = (tabId) => {
    navigate(`/dashboard?tab=${tabId}`);
  };

  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: 'Pratiksha Meshram',
    email: 'pratikshameshram186@gmail.com',
    phone: '+91 98765 43210',
    address: 'Mumbai, Maharashtra, India',
    bio: 'Fashion enthusiast and lover of custom-tailored ethnic wear.',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400'
  });
  const [tempProfile, setTempProfile] = useState({ ...profile });
  const [language, setLanguage] = useState('English');
  const [notifications, setNotifications] = useState({
    orderUpdates: true,
    promotions: false,
    newArrivals: true
  });
  const [localMeasurements, setLocalMeasurements] = useState({ ...measurements });

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setTempProfile(prev => ({ ...prev, avatar: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleProfileUpdate = (e) => {
    e.preventDefault();
    setProfile({ ...tempProfile });
    setIsEditing(false);
    // In a real app, you'd send this to the server
    alert('Profile updated successfully!');
  };

  const startEditing = () => {
    setTempProfile({ ...profile });
    setIsEditing(true);
  };

  const stats = [
    { label: 'Total Orders', value: '24', icon: ShoppingBag, color: '#eff6ff', textColor: '#2563eb' },
    { label: 'Earnings', value: '$4,290', icon: DollarSign, color: '#f0fdf4', textColor: '#16a34a' },
    { label: 'Active Chats', value: '5', icon: MessageSquare, color: '#f3e5f5', textColor: '#9333ea' },
    { label: 'Growth', value: '+12%', icon: TrendingUp, color: '#fff7ed', textColor: '#ea580c' }
  ];

  return (
    <div className="section container" style={{ paddingTop: '120px' }}>
      <div style={{ display: 'flex', gap: '48px' }}>
        {/* Sidebar */}
        <aside style={{ width: '250px', flexShrink: 0, display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {[
            { id: 'overview', label: 'Overview', icon: LayoutDashboard },
            { id: 'profile', label: 'My Profile', icon: UserIcon },
            { id: 'orders', label: 'My Orders', icon: ShoppingBag },
            { id: 'messages', label: 'Messages', icon: MessageSquare },
            { id: 'notifications', label: 'Notifications', icon: Bell },
            { id: 'settings', label: 'Settings', icon: Settings }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{ 
                width: '100%', display: 'flex', alignItems: 'center', gap: '16px', padding: '16px 24px', borderRadius: '16px', transition: 'all 0.3s', fontWeight: 'bold',
                background: activeTab === tab.id ? '#d4af37' : 'transparent',
                color: activeTab === tab.id ? 'white' : '#666'
              }}
            >
              <tab.icon size={20} /> {tab.label}
            </button>
          ))}
          <button
            onClick={() => {
              logout();
              navigate('/login');
            }}
            style={{ 
              width: '100%', display: 'flex', alignItems: 'center', gap: '16px', padding: '16px 24px', borderRadius: '16px', transition: 'all 0.3s', fontWeight: 'bold',
              background: 'transparent', color: '#ff4444', marginTop: 'auto'
            }}
          >
            <LogOut size={20} /> Logout
          </button>
        </aside>

        {/* Content */}
        <main style={{ flex: 1 }}>
          {activeTab === 'overview' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '48px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '24px' }}>
                {stats.map((stat, idx) => (
                  <motion.div 
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    style={{ background: 'white', padding: '24px', borderRadius: '24px', border: '1px solid #fce4ec' }}
                  >
                    <div style={{ width: '48px', height: '48px', background: stat.color, color: stat.textColor, borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
                      <stat.icon size={24} />
                    </div>
                    <p style={{ fontSize: '12px', color: '#999', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1px' }}>{stat.label}</p>
                    <h3 style={{ fontSize: '24px', fontWeight: 'bold', marginTop: '4px' }}>{stat.value}</h3>
                  </motion.div>
                ))}
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '48px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                  <h3 style={{ fontSize: '24px', fontWeight: 'bold' }}>Active Order</h3>
                  <OrderTracking status={MOCK_ORDERS[0].status} />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                  <h3 style={{ fontSize: '24px', fontWeight: 'bold' }}>Recent Chat</h3>
                  <ChatWindow />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'profile' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h2 style={{ fontSize: '32px', fontWeight: 'bold' }}>My Profile</h2>
                {!isEditing && (
                  <button 
                    onClick={startEditing}
                    className="btn-premium"
                    style={{ background: '#d4af37', color: 'white' }}
                  >
                    Edit Profile
                  </button>
                )}
              </div>

              <div style={{ background: 'white', borderRadius: '30px', border: '1px solid #fce4ec', padding: '48px', display: 'flex', gap: '48px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '24px' }}>
                  <div style={{ position: 'relative' }}>
                    <img 
                      src={isEditing ? tempProfile.avatar : profile.avatar} 
                      alt="Profile" 
                      style={{ width: '150px', height: '150px', borderRadius: '50%', objectFit: 'cover', border: '4px solid #fce4ec' }} 
                    />
                    {isEditing && (
                      <>
                        <input 
                          type="file" 
                          ref={fileInputRef}
                          onChange={handlePhotoChange}
                          accept="image/*"
                          style={{ display: 'none' }}
                        />
                        <button 
                          type="button"
                          onClick={() => fileInputRef.current?.click()}
                          style={{ position: 'absolute', bottom: '0', right: '0', background: '#d4af37', color: 'white', border: 'none', borderRadius: '50%', width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 10px rgba(0,0,0,0.1)', cursor: 'pointer' }}
                        >
                          <Camera size={20} />
                        </button>
                      </>
                    )}
                  </div>
                  <div style={{ textAlign: 'center' }}>
                    <h3 style={{ fontSize: '24px', fontWeight: 'bold' }}>{profile.name}</h3>
                    <p style={{ color: '#999' }}>Customer</p>
                  </div>
                </div>

                <div style={{ flex: 1 }}>
                  <form onSubmit={handleProfileUpdate} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
                    <div style={{ gridColumn: 'span 1' }}>
                      <label style={{ display: 'block', fontSize: '12px', fontWeight: 'bold', marginBottom: '8px', textTransform: 'uppercase', color: '#999' }}>Full Name</label>
                      <input 
                        type="text" 
                        disabled={!isEditing}
                        value={isEditing ? tempProfile.name : profile.name}
                        onChange={(e) => setTempProfile({...tempProfile, name: e.target.value})}
                        style={{ width: '100%', padding: '16px', borderRadius: '12px', border: '1px solid #fce4ec', outline: 'none', background: isEditing ? 'white' : '#fafafa' }}
                      />
                    </div>
                    <div style={{ gridColumn: 'span 1' }}>
                      <label style={{ display: 'block', fontSize: '12px', fontWeight: 'bold', marginBottom: '8px', textTransform: 'uppercase', color: '#999' }}>Email Address</label>
                      <input 
                        type="email" 
                        disabled={!isEditing}
                        value={isEditing ? tempProfile.email : profile.email}
                        onChange={(e) => setTempProfile({...tempProfile, email: e.target.value})}
                        style={{ width: '100%', padding: '16px', borderRadius: '12px', border: '1px solid #fce4ec', outline: 'none', background: isEditing ? 'white' : '#fafafa' }}
                      />
                    </div>
                    <div style={{ gridColumn: 'span 1' }}>
                      <label style={{ display: 'block', fontSize: '12px', fontWeight: 'bold', marginBottom: '8px', textTransform: 'uppercase', color: '#999' }}>Phone Number</label>
                      <input 
                        type="text" 
                        disabled={!isEditing}
                        value={isEditing ? tempProfile.phone : profile.phone}
                        onChange={(e) => setTempProfile({...tempProfile, phone: e.target.value})}
                        style={{ width: '100%', padding: '16px', borderRadius: '12px', border: '1px solid #fce4ec', outline: 'none', background: isEditing ? 'white' : '#fafafa' }}
                      />
                    </div>
                    <div style={{ gridColumn: 'span 1' }}>
                      <label style={{ display: 'block', fontSize: '12px', fontWeight: 'bold', marginBottom: '8px', textTransform: 'uppercase', color: '#999' }}>Location</label>
                      <input 
                        type="text" 
                        disabled={!isEditing}
                        value={isEditing ? tempProfile.address : profile.address}
                        onChange={(e) => setTempProfile({...tempProfile, address: e.target.value})}
                        style={{ width: '100%', padding: '16px', borderRadius: '12px', border: '1px solid #fce4ec', outline: 'none', background: isEditing ? 'white' : '#fafafa' }}
                      />
                    </div>
                    <div style={{ gridColumn: 'span 2' }}>
                      <label style={{ display: 'block', fontSize: '12px', fontWeight: 'bold', marginBottom: '8px', textTransform: 'uppercase', color: '#999' }}>Bio</label>
                      <textarea 
                        rows="4"
                        disabled={!isEditing}
                        value={isEditing ? tempProfile.bio : profile.bio}
                        onChange={(e) => setTempProfile({...tempProfile, bio: e.target.value})}
                        style={{ width: '100%', padding: '16px', borderRadius: '12px', border: '1px solid #fce4ec', outline: 'none', background: isEditing ? 'white' : '#fafafa', resize: 'none' }}
                      />
                    </div>
                    {isEditing && (
                      <div style={{ gridColumn: 'span 2', display: 'flex', gap: '16px', marginTop: '16px' }}>
                        <button 
                          type="submit"
                          className="btn-premium"
                          style={{ background: '#d4af37', color: 'white', flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
                        >
                          <Save size={20} /> Save Changes
                        </button>
                        <button 
                          type="button"
                          onClick={() => setIsEditing(false)}
                          style={{ flex: 1, padding: '16px', borderRadius: '12px', border: '1px solid #ddd', fontWeight: 'bold' }}
                        >
                          Cancel
                        </button>
                      </div>
                    )}
                  </form>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'orders' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              <h2 style={{ fontSize: '32px', fontWeight: 'bold' }}>Order History</h2>
              <div style={{ background: 'white', borderRadius: '30px', border: '1px solid #fce4ec', overflow: 'hidden' }}>
                <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
                  <thead style={{ background: 'rgba(252, 228, 236, 0.3)' }}>
                    <tr>
                      <th style={{ padding: '16px 24px', fontWeight: 'bold', fontSize: '12px', textTransform: 'uppercase' }}>Order ID</th>
                      <th style={{ padding: '16px 24px', fontWeight: 'bold', fontSize: '12px', textTransform: 'uppercase' }}>Date</th>
                      <th style={{ padding: '16px 24px', fontWeight: 'bold', fontSize: '12px', textTransform: 'uppercase' }}>Status</th>
                      <th style={{ padding: '16px 24px', fontWeight: 'bold', fontSize: '12px', textTransform: 'uppercase' }}>Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {MOCK_ORDERS.map(order => (
                      <tr key={order.id} style={{ borderBottom: '1px solid #fce4ec' }}>
                        <td style={{ padding: '16px 24px', fontWeight: 'bold' }}>#{order.id.toUpperCase()}</td>
                        <td style={{ padding: '16px 24px', color: '#666' }}>{order.date}</td>
                        <td style={{ padding: '16px 24px' }}>
                          <span style={{ padding: '4px 12px', borderRadius: '50px', background: 'rgba(212, 175, 55, 0.2)', color: '#d4af37', fontSize: '10px', fontWeight: 'bold', textTransform: 'uppercase' }}>
                            {order.status}
                          </span>
                        </td>
                        <td style={{ padding: '16px 24px', fontWeight: 'bold' }}>${order.total}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'settings' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
              <h2 style={{ fontSize: '32px', fontWeight: 'bold' }}>Settings</h2>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '24px' }}>
                {/* Edit Profile Quick Link */}
                <div 
                  onClick={() => setActiveTab('profile')}
                  style={{ background: 'white', padding: '24px', borderRadius: '24px', border: '1px solid #fce4ec', display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer' }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <div style={{ width: '48px', height: '48px', background: '#fce4ec', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <UserCog size={24} color="#d4af37" />
                    </div>
                    <div>
                      <h4 style={{ fontWeight: 'bold' }}>Edit Profile</h4>
                      <p style={{ fontSize: '12px', color: '#999' }}>Update your personal information and photo</p>
                    </div>
                  </div>
                  <ChevronRight size={20} color="#ccc" />
                </div>

                {/* Saved Addresses */}
                <div style={{ background: 'white', padding: '24px', borderRadius: '24px', border: '1px solid #fce4ec' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
                    <div style={{ width: '48px', height: '48px', background: '#fce4ec', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <MapPin size={24} color="#d4af37" />
                    </div>
                    <h4 style={{ fontWeight: 'bold' }}>Saved Addresses</h4>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {addresses.map(addr => (
                      <div key={addr.id} style={{ padding: '16px', borderRadius: '12px', border: '1px solid #eee', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                          <span style={{ fontSize: '10px', fontWeight: 'bold', textTransform: 'uppercase', color: '#d4af37', background: '#fff9e6', padding: '2px 8px', borderRadius: '4px', marginBottom: '4px', display: 'inline-block' }}>{addr.type}</span>
                          <p style={{ fontSize: '14px' }}>{addr.address}</p>
                        </div>
                        <button style={{ color: '#d4af37', fontSize: '12px', fontWeight: 'bold', background: 'none', border: 'none', cursor: 'pointer' }}>Edit</button>
                      </div>
                    ))}
                    <button 
                      onClick={() => navigate('/add-address')}
                      style={{ width: '100%', padding: '12px', borderRadius: '12px', border: '1px dashed #d4af37', color: '#d4af37', fontWeight: 'bold', background: 'none', cursor: 'pointer', marginTop: '8px' }}
                    >
                      + Add New Address
                    </button>
                  </div>
                </div>

                {/* Language Selection */}
                <div style={{ background: 'white', padding: '24px', borderRadius: '24px', border: '1px solid #fce4ec' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
                    <div style={{ width: '48px', height: '48px', background: '#fce4ec', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Globe size={24} color="#d4af37" />
                    </div>
                    <h4 style={{ fontWeight: 'bold' }}>Select Language</h4>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: '12px' }}>
                    {['English', 'Hindi', 'Tamil', 'Urdu'].map(lang => (
                      <button
                        key={lang}
                        onClick={() => setLanguage(lang)}
                        style={{ 
                          padding: '12px', borderRadius: '12px', border: '1px solid', transition: 'all 0.3s', fontWeight: 'bold',
                          borderColor: language === lang ? '#d4af37' : '#eee',
                          background: language === lang ? '#fff9e6' : 'white',
                          color: language === lang ? '#d4af37' : '#666'
                        }}
                      >
                        {lang}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Notification Settings */}
                <div style={{ background: 'white', padding: '24px', borderRadius: '24px', border: '1px solid #fce4ec' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
                    <div style={{ width: '48px', height: '48px', background: '#fce4ec', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <BellRing size={24} color="#d4af37" />
                    </div>
                    <h4 style={{ fontWeight: 'bold' }}>Notification Settings</h4>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    {[
                      { id: 'orderUpdates', label: 'Order Status Updates' },
                      { id: 'promotions', label: 'Promotions & Offers' },
                      { id: 'newArrivals', label: 'New Arrivals' }
                    ].map(item => (
                      <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ fontSize: '14px' }}>{item.label}</span>
                        <button 
                          onClick={() => setNotifications(prev => ({ ...prev, [item.id]: !prev[item.id] }))}
                          style={{ 
                            width: '48px', height: '24px', borderRadius: '24px', position: 'relative', transition: 'all 0.3s', cursor: 'pointer', border: 'none',
                            background: notifications[item.id] ? '#d4af37' : '#eee'
                          }}
                        >
                          <div style={{ 
                            width: '18px', height: '18px', background: 'white', borderRadius: '50%', position: 'absolute', top: '3px', transition: 'all 0.3s',
                            left: notifications[item.id] ? '27px' : '3px'
                          }} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Measurements */}
                <div style={{ background: 'white', padding: '24px', borderRadius: '24px', border: '1px solid #fce4ec' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
                    <div style={{ width: '48px', height: '48px', background: '#fce4ec', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Ruler size={24} color="#d4af37" />
                    </div>
                    <h4 style={{ fontWeight: 'bold' }}>My Measurements (inches)</h4>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '20px' }}>
                    {Object.entries(localMeasurements).map(([key, value]) => (
                      <div key={key}>
                        <label style={{ display: 'block', fontSize: '10px', fontWeight: 'bold', textTransform: 'uppercase', color: '#999', marginBottom: '4px' }}>{key}</label>
                        <input 
                          type="text" 
                          value={value}
                          onChange={(e) => setLocalMeasurements(prev => ({ ...prev, [key]: e.target.value }))}
                          style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #eee', outline: 'none' }}
                        />
                      </div>
                    ))}
                  </div>
                  <button 
                    onClick={() => {
                      updateMeasurements(localMeasurements);
                      alert('Measurements saved successfully!');
                    }}
                    className="btn-premium" 
                    style={{ width: '100%', background: '#d4af37', color: 'white', marginTop: '24px' }}
                  >
                    Save Measurements
                  </button>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
