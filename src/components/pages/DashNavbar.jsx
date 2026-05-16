// src/components/pages/DashNavbar.jsx

import React, { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { 
  User, 
  LogOut, 
  Menu, 
  X, 
  Bell, 
  Search, 
  Settings, 
  ChevronDown,
  Globe,
  LayoutDashboard
} from "lucide-react";

import "./dashnavbar.css";

const DashNavbar = ({ toggleSidebar }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [showUserDropdown, setShowUserDropdown] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="tm-navbar">
      <div className="tm-navbar-container">
        {/* LEFT: Menu Toggle & Search */}
        <div className="tm-navbar-left">
          <button className="tm-mobile-menu-btn" onClick={toggleSidebar}>
            <Menu size={20} />
          </button>
          
          <div className="tm-nav-search-wrapper">
            <Search size={18} className="search-icon" />
            <input type="text" placeholder="Search markets, users..." className="tm-nav-search-input" />
          </div>
        </div>

        {/* MIDDLE: Hidden on Mobile, Status on Desktop */}
        <div className="tm-navbar-middle desktop-only">
          <div className="tm-market-status">
            <span className="status-dot pulse"></span>
            <span className="status-text">LIVE TRADING ACTIVE</span>
          </div>
        </div>

        {/* RIGHT: Actions & Profile */}
        <div className="tm-navbar-right">
          <div className="tm-nav-actions">
            <button className="nav-action-btn desktop-only" title="Language">
              <Globe size={18} />
            </button>
            
            <div className="notification-wrapper">
              <button 
                className={`nav-action-btn ${showNotifications ? 'active' : ''}`} 
                onClick={() => setShowNotifications(!showNotifications)}
                title="Notifications"
              >
                <Bell size={18} />
                <span className="notification-badge">2</span>
              </button>
              
              <AnimatePresence>
                {showNotifications && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="nav-dropdown notification-dropdown"
                  >
                    <div className="dropdown-header">Notifications</div>
                    <div className="dropdown-content">
                      <div className="notif-item">
                        <div className="notif-icon success"><Bell size={14} /></div>
                        <div className="notif-text">
                          <p>Withdrawal of $500 successful</p>
                          <span>2 hours ago</span>
                        </div>
                      </div>
                      <div className="notif-item">
                        <div className="notif-icon info"><User size={14} /></div>
                        <div className="notif-text">
                          <p>New referral joined your team</p>
                          <span>5 hours ago</span>
                        </div>
                      </div>
                    </div>
                    <div className="dropdown-footer">View All</div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button className="nav-action-btn desktop-only" onClick={() => navigate("/dash-profile")} title="Settings">
              <Settings size={18} />
            </button>
          </div>

          <div className="divider desktop-only"></div>

          {/* User Profile Pill */}
          <div className="user-profile-wrapper">
            <button 
              className={`user-profile-pill ${showUserDropdown ? 'active' : ''}`}
              onClick={() => setShowUserDropdown(!showUserDropdown)}
            >
              <div className="avatar-small">
                {user?.name?.charAt(0).toUpperCase() || 'U'}
              </div>
              <div className="user-meta desktop-only">
                <span className="user-name">{user?.name || 'Trader'}</span>
                <span className="user-id">{user?.referralCode || 'ID: ---'}</span>
              </div>
              <ChevronDown size={14} className={`chevron ${showUserDropdown ? 'rotate' : ''}`} />
            </button>

            <AnimatePresence>
              {showUserDropdown && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 10 }}
                  className="nav-dropdown profile-dropdown"
                >
                  <div className="dropdown-user-header mobile-only">
                    <p className="user-name">{user?.name}</p>
                    <p className="user-id">{user?.referralCode}</p>
                  </div>
                  
                  <button className="dropdown-item" onClick={() => navigate("/dashboard")}>
                    <LayoutDashboard size={16} /> Dashboard
                  </button>
                  <button className="dropdown-item" onClick={() => navigate("/dash-profile")}>
                    <User size={16} /> My Profile
                  </button>
                  <button className="dropdown-item" onClick={() => navigate("/dash-profile")}>
                    <Settings size={16} /> Settings
                  </button>
                  <div className="dropdown-divider"></div>
                  <button className="dropdown-item logout" onClick={handleLogout}>
                    <LogOut size={16} /> Sign Out
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default DashNavbar;