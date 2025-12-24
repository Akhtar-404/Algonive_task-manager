import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  LayoutDashboard,
  CheckSquare,
  LogOut,
  Menu,
  X
} from 'lucide-react';

const Layout = ({ children }) => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navItems = [
    { path: '/dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
    { path: '/tasks', label: 'Tasks', icon: <CheckSquare size={20} /> }
  ];

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <header style={{
        backgroundColor: 'white',
        borderBottom: '1px solid #e5e7eb',
        padding: '15px 0',
        position: 'sticky',
        top: 0,
        zIndex: 100
      }}>
        <div className="container" style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '30px' }}>
            <Link 
              to="/dashboard" 
              style={{ 
                textDecoration: 'none',
                fontSize: '24px',
                fontWeight: '700',
                color: '#4f46e5',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}
            >
              <CheckSquare size={28} />
              TaskManager
            </Link>

            {/* Desktop Navigation */}
            <nav style={{ 
              display: 'flex', 
              gap: '10px',
              '@media (max-width: 768px)': { display: 'none' }
            }} className="desktop-nav">
              {navItems.map(item => (
                <Link
                  key={item.path}
                  to={item.path}
                  style={{
                    textDecoration: 'none',
                    padding: '10px 16px',
                    borderRadius: '6px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    color: location.pathname === item.path ? '#4f46e5' : '#6b7280',
                    backgroundColor: location.pathname === item.path ? '#eef2ff' : 'transparent',
                    fontWeight: location.pathname === item.path ? '600' : '400',
                    transition: 'all 0.2s'
                  }}
                >
                  {item.icon}
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
            {/* User Info */}
            <div style={{ 
              textAlign: 'right',
              '@media (max-width: 768px)': { display: 'none' }
            }} className="user-info">
              <div style={{ fontWeight: '600', fontSize: '14px' }}>
                {user?.name}
              </div>
              <div style={{ fontSize: '12px', color: '#6b7280' }}>
                {user?.team}
              </div>
            </div>

            {/* Desktop Logout */}
            <button
              onClick={handleLogout}
              className="btn btn-outline desktop-logout"
              style={{ gap: '8px' }}
            >
              <LogOut size={18} />
              Logout
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="mobile-menu-btn"
              style={{
                display: 'none',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                padding: '8px'
              }}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div 
            className="mobile-nav"
            style={{
              display: 'none',
              borderTop: '1px solid #e5e7eb',
              marginTop: '15px',
              paddingTop: '15px'
            }}
          >
            <div className="container">
              <div style={{ marginBottom: '15px' }}>
                <div style={{ fontWeight: '600', marginBottom: '5px' }}>
                  {user?.name}
                </div>
                <div style={{ fontSize: '14px', color: '#6b7280' }}>
                  {user?.email}
                </div>
                <div style={{ fontSize: '12px', color: '#6b7280' }}>
                  Team: {user?.team}
                </div>
              </div>
              
              {navItems.map(item => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setMobileMenuOpen(false)}
                  style={{
                    textDecoration: 'none',
                    padding: '12px',
                    borderRadius: '6px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    color: location.pathname === item.path ? '#4f46e5' : '#6b7280',
                    backgroundColor: location.pathname === item.path ? '#eef2ff' : 'transparent',
                    fontWeight: location.pathname === item.path ? '600' : '400',
                    marginBottom: '8px'
                  }}
                >
                  {item.icon}
                  {item.label}
                </Link>
              ))}
              
              <button
                onClick={() => {
                  handleLogout();
                  setMobileMenuOpen(false);
                }}
                className="btn btn-outline"
                style={{ 
                  width: '100%',
                  justifyContent: 'center',
                  marginTop: '10px'
                }}
              >
                <LogOut size={18} />
                Logout
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main style={{ flex: 1, padding: '30px 0' }}>
        <div className="container">
          {children}
        </div>
      </main>

      {/* Footer */}
      <footer style={{
        backgroundColor: 'white',
        borderTop: '1px solid #e5e7eb',
        padding: '20px 0',
        textAlign: 'center',
        color: '#6b7280',
        fontSize: '14px'
      }}>
        <div className="container">
          <p>© 2025 TaskManager. Built for small teams and startups.</p>
        </div>
      </footer>

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav,
          .user-info,
          .desktop-logout {
            display: none !important;
          }
          .mobile-menu-btn,
          .mobile-nav {
            display: block !important;
          }
        }
      `}</style>
    </div>
  );
};

export default Layout;
