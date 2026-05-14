import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import TeamPackageHistory from "./network/TeamPackageHistory";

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
  const navigate = useNavigate();
  const [openDropdown, setOpenDropdown] = useState(null);

  const toggleDropdown = (name) => {
    setOpenDropdown(openDropdown === name ? null : name);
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
          <div className="tm-user-avatar">S</div>
          <h5>sunaina</h5>
          <p>ID TM395315</p>
          <span>Status : Inactive</span>
        </div>

        <div className="tm-menu">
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
              <button onClick={() => navigate("/tree-view")}>Tree View</button>
            </div>
          </div>

          <button className="tm-menu-btn">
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
              <button onClick={() => navigate("/reward-income")}>Rewards Income</button>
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

          <button className="tm-menu-btn logout-btn">
            <FaSignOutAlt />
            <span>Logout</span>
          </button>
        </div>
      </div>
    </>
  );
};

export default DashSidebar;