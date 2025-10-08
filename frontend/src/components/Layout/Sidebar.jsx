import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import '../../styles/global.css';

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();

  const menuItems = [
    {
      label: 'Dashboard',
      path: '/dashboard',
      icon: '🏠',
      requiresAuth: true
    },
    {
      label: 'Search Recipes',
      path: '/search',
      icon: '🔍',
      requiresAuth: true
    },
    {
      label: 'My Profile',
      path: '/profile',
      icon: '👤',
      requiresAuth: true
    },
    {
      label: 'Scan QR',
      path: '/',
      icon: '📱',
      requiresAuth: false
    }
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <aside className="sidebar">
      <nav className="sidebar-nav">
        {menuItems.map((item) => (
          (!item.requiresAuth || (item.requiresAuth && user)) && (
            <div
              key={item.path}
              className={`sidebar-item ${isActive(item.path) ? 'active' : ''}`}
              onClick={() => navigate(item.path)}
            >
              <span className="sidebar-icon">{item.icon}</span>
              <span className="sidebar-label">{item.label}</span>
            </div>
          )
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;