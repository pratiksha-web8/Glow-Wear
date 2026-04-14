import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import Shop from './pages/Shop.jsx';
import CustomDesignFlow from './components/CustomDesignFlow.jsx';
import TailorsPage from './pages/Tailors.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Messages from './pages/Messages.jsx';
import TailorDashboard from './pages/TailorDashboard.jsx';
import Login from './pages/Login.jsx';
import Signup from './pages/Signup.jsx';
import Checkout from './pages/Checkout.jsx';
import AddAddress from './pages/AddAddress.jsx';
import { AuthProvider, useAuth } from './context/AuthContext.jsx';
import { TailorProvider } from './context/TailorContext.jsx';

function RequireAuth({ children }) {
  const { isAuthenticated } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
}

export default function App() {
  return (
    <AuthProvider>
      <TailorProvider>
        <div className="app-container">
          <Navbar />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/shop" element={
                <RequireAuth>
                  <Shop />
                </RequireAuth>
              } />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/messages" element={<Messages />} />
              <Route path="/tailor-dashboard" element={
                <RequireAuth>
                  <TailorDashboard />
                </RequireAuth>
              } />
              <Route path="/design" element={
                <RequireAuth>
                  <div className="section container">
                    <div className="section-header">
                      <h1 className="section-title">Design Your Masterpiece</h1>
                      <p>Follow our simple 4-step process to create your custom outfit.</p>
                    </div>
                    <CustomDesignFlow />
                  </div>
                </RequireAuth>
              } />
              <Route path="/tailors" element={<TailorsPage />} />
              <Route path="/checkout" element={
                <RequireAuth>
                  <Checkout />
                </RequireAuth>
              } />
              <Route path="/dashboard" element={
                <RequireAuth>
                  <Dashboard />
                </RequireAuth>
              } />
              <Route path="/add-address" element={
                <RequireAuth>
                  <AddAddress />
                </RequireAuth>
              } />
            </Routes>
          </main>
          <Footer />
        </div>
      </TailorProvider>
    </AuthProvider>
  );
}
