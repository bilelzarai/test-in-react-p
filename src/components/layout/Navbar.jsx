import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Bell, Search, Moon, Sun, LogOut, Settings as SettingsIcon, User } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { useApp } from '../../context/AppContext';
import Avatar from '../common/Avatar';
import './Navbar.css';

const Navbar = ({ toggleSidebar, isSidebarOpen }) => {
  const { user, logout } = useAuth();
  const { isDarkMode, toggleTheme } = useTheme();
  const { notifications } = useApp();
  const location = useLocation();
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  const unreadNotifications = notifications.filter(n => !n.read).length;

  const handleLogout = () => {
    logout();
  };

  const handleToggle = () => {
    toggleSidebar();
  };

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <button className="menu-toggle menu-toggle-mobile" onClick={handleToggle}>
          {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
        <Link to="/" className="navbar-logo">
          <div className="logo-icon">TM</div>
          <span className="logo-text">TaskManager</span>
        </Link>
      </div>

      <div className="navbar-center">
        <div className="search-bar">
          <Search size={18} />
          <input type="text" placeholder="Search projects, tasks..." />
        </div>
      </div>

      <div className="navbar-right">
        <button className="icon-button" onClick={toggleTheme}>
          {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        <div className="notification-wrapper">
          <button 
            className="icon-button notification-button" 
            onClick={() => setShowNotifications(!showNotifications)}
          >
            <Bell size={20} />
            {unreadNotifications > 0 && (
              <span className="notification-badge">{unreadNotifications}</span>
            )}
          </button>
          
          {showNotifications && (
            <div className="notification-dropdown">
              <div className="dropdown-header">
                <h4>Notifications</h4>
                <span className="badge">{unreadNotifications} new</span>
              </div>
              <div className="notification-list">
                {notifications.length === 0 ? (
                  <div className="no-notifications">No notifications</div>
                ) : (
                  notifications.slice(0, 5).map(notif => (
                    <div key={notif.id} className={`notification-item ${notif.read ? 'read' : ''}`}>
                      <div className="notification-content">
                        <strong>{notif.summary}</strong>
                        <p>{notif.detail}</p>
                      </div>
                    </div>
                  ))
                )}
              </div>
              {notifications.length > 0 && (
                <div className="dropdown-footer">
                  <Link to="/notifications">View all notifications</Link>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="profile-wrapper">
          <button 
            className="profile-button" 
            onClick={() => setShowProfileMenu(!showProfileMenu)}
          >
            <Avatar 
              src={user?.avatar} 
              name={user?.name} 
              size="small"
              status="online"
            />
            <span className="profile-name">{user?.name}</span>
          </button>

          {showProfileMenu && (
            <div className="profile-dropdown">
              <div className="dropdown-header">
                <Avatar 
                  src={user?.avatar} 
                  name={user?.name} 
                  size="medium"
                />
                <div className="profile-info">
                  <strong>{user?.name}</strong>
                  <span>{user?.email}</span>
                </div>
              </div>
              <div className="dropdown-menu">
                <Link to="/settings" className="dropdown-item">
                  <User size={18} />
                  <span>Profile</span>
                </Link>
                <Link to="/settings" className="dropdown-item">
                  <SettingsIcon size={18} />
                  <span>Settings</span>
                </Link>
                <button className="dropdown-item" onClick={handleLogout}>
                  <LogOut size={18} />
                  <span>Logout</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
