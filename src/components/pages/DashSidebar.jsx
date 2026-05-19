import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

import {
  FaTachometerAlt,
  FaUser,
  FaNetworkWired,
  FaUsers,
  FaBolt,
  FaMoneyBillWave,
  FaClipboardList,
  FaHeadset,
  FaSignOutAlt,
  FaTimes,
  FaChevronDown,
} from "react-icons/fa";

import "./sidebar.css";

const DashSidebar = ({ openSidebar, setOpenSidebar }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [openDropdown, setOpenDropdown] = useState(null);

  const toggleDropdown = (name) => {
    setOpenDropdown(openDropdown === name ? null : name);
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <>
      {openSidebar && (
        <div className="tm-overlay" onClick={() => setOpenSidebar(false)} />
      )}

      <div className={`tm-sidebar ${openSidebar ? "mobile-open" : ""}`}>
        <div className="tm-sidebar-header">
          <h2>TRADE META</h2>
          <button
            className="tm-close-btn"
            onClick={() => setOpenSidebar(false)}
          >
            <FaTimes />
          </button>
        </div>

        <div className="tm-user-box">
          <div className="tm-user-avatar">{user?.name?.charAt(0) || 'U'}</div>
          <h5>{user?.name || 'User'}</h5>
          <p>ID: {user?.referralCode || 'N/A'}</p>
          <span className={user?.isActive ? 'status-active' : 'status-inactive'}>
            Status : {user?.isActive ? 'Active' : 'Inactive'}
          </span>
        </div>

        <div className="tm-menu">
          {user?.role === 'admin' && (
            <button
              className="tm-menu-btn"
              onClick={() => navigate("/admin-portal")}
              style={{ background: 'rgba(249, 115, 22, 0.15)', color: '#f97316', borderLeft: '4px solid #f97316', fontWeight: 'bold' }}
            >
              <FaNetworkWired style={{ color: '#f97316' }} />
              <span>Admin Portal</span>
            </button>
          )}

          <button
            className="tm-menu-btn active"
            onClick={() => navigate("/dashboard")}
          >
            <FaTachometerAlt />
            <span>Dashboard</span>
          </button>

          <button
            className="tm-menu-btn"
            onClick={() => navigate("/dash-profile")}
          >
            <FaUser />
            <span>My Profile</span>
          </button>

          {/* Network */}
          <div className="tm-dropdown">
            <button
              className={`tm-menu-btn ${openDropdown === "network" ? "dropdown-active" : ""}`}
              onClick={() => toggleDropdown("network")}
            >
              <FaNetworkWired />
              <span>Network</span>
              <FaChevronDown className="tm-arrow" />
            </button>

            <div className={`tm-dropdown-menu ${openDropdown === "network" ? "open" : ""}`}>
              <button onClick={() => navigate("/team-package-history")}>Team Package History</button>
              <button onClick={() => navigate("/my-direct-team")}>My Direct Team</button>
              <button onClick={() => navigate("/my-team")}>My Team</button>
              <button onClick={() => navigate("/my-tree")}>Tree View</button>
            </div>
          </div>

          <button className="tm-menu-btn" onClick={() => navigate("/dashboard")}>
            <FaUsers />
            <span>Refer Now</span>
          </button>

          <button
            className="tm-menu-btn"
            onClick={() => navigate("/activate-account")}
          >
            <FaBolt />
            <span>Activate Account</span>
          </button>

          {/* Deposit */}
          <div className="tm-dropdown">
            <button
              className={`tm-menu-btn ${openDropdown === "deposit" ? "dropdown-active" : ""}`}
              onClick={() => toggleDropdown("deposit")}
            >
              <FaMoneyBillWave />
              <span>Transactions</span>
              <FaChevronDown className="tm-arrow" />
            </button>

            <div className={`tm-dropdown-menu ${openDropdown === "deposit" ? "open" : ""}`}>
                <button onClick={() => navigate("/deposit")}>Deposit</button>
              <button onClick={() => navigate("/withdrawl")}>Withdrawl</button>
              <button onClick={() => navigate("/deposit-report")}>Deposit Report</button>
              <button onClick={() => navigate("/withdrawl-report")}>Withdrawl Report</button>
              <button onClick={() => navigate("/transaction-statement")}>Transaction Statement</button>
            </div>
          </div>

          {/* Reports */}
          <div className="tm-dropdown">
            <button
              className={`tm-menu-btn ${openDropdown === "reports" ? "dropdown-active" : ""}`}
              onClick={() => toggleDropdown("reports")}
            >
              <FaClipboardList />
              <span>Reports</span>
              <FaChevronDown className="tm-arrow" />
            </button>

            <div className={`tm-dropdown-menu ${openDropdown === "reports" ? "open" : ""}`}>
              <button onClick={() => navigate("/referal-income")}>Referal Income</button>
              <button onClick={() => navigate("/cashback-income")}>Cashback Income</button>
              <button onClick={() => navigate("/level-income")}>Level Income</button>
              <button onClick={() => navigate("/rewards-income")}>Rewards Income</button>
              <button onClick={() => navigate("/insentive")}> Royalty Rank Insentive</button>
            </div>
          </div>

          {/* Support */}
          <div className="tm-dropdown">
            <button
              className={`tm-menu-btn ${openDropdown === "support" ? "dropdown-active" : ""}`}
              onClick={() => toggleDropdown("support")}
            >
              <FaHeadset />
              <span>Support</span>
              <FaChevronDown className="tm-arrow" />
            </button>

            <div className={`tm-dropdown-menu ${openDropdown === "support" ? "open" : ""}`}>
              <button onClick={() => navigate("/generate-ticket")}>Generate Ticket</button>
              <button onClick={() => navigate("/ticket-status")}>Ticket Status</button>
            </div>
          </div>

          <button className="tm-menu-btn logout-btn" onClick={handleLogout}>
            <FaSignOutAlt />
            <span>Logout</span>
          </button>
        </div>
      </div>
    </>
  );
};

export default DashSidebar;