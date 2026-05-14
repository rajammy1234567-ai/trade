// DashNavbar.jsx

import React, { useState } from "react";

import "bootstrap/dist/css/bootstrap.min.css";

import {
  FaUserAlt,
  FaIdCard,
  FaSignOutAlt,
  FaBars,
  FaTimes
} from "react-icons/fa";

import "./dashnavbar.css";

const DashNavbar = ({ toggleSidebar }) => {

  const [openProfile, setOpenProfile] = useState(false);

  return (
    <>

      <nav className="tm-navbar">

        <div className="tm-navbar-container">

          {/* LEFT SIDE */}

          <div className="tm-navbar-left">

            {/* SIDEBAR TOGGLE */}

            <button
              className="tm-mobile-menu-btn"
              onClick={toggleSidebar}
            >
              <FaBars />
            </button>

            {/* LOGO */}

            <img
              src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
              alt="logo"
              className="tm-logo"
            />

            {/* BRAND */}

            <h2 className="tm-brand">
              TRADE META
            </h2>

          </div>

          {/* DESKTOP MENU */}

          <div className="tm-navbar-right desktop-menu">

            <div className="tm-user-box-nav">

              <FaUserAlt />

              <div className="tm-user-info">

                <small className="fw-bold">
                  TM395315
                </small>

                <small>
                  SUNAINA
                </small>

              </div>

            </div>

            <div className="tm-nav-item">
              <FaIdCard />
              <span>PROFILE</span>
            </div>

            <div className="tm-nav-item">
              <FaSignOutAlt />
              <span>LOGOUT</span>
            </div>

          </div>

          {/* MOBILE PROFILE */}

          <div className="mobile-profile-wrapper">

            <button
              className="tm-profile-btn"
              onClick={() => setOpenProfile(!openProfile)}
            >
              {
                openProfile ? <FaTimes /> : <FaUserAlt />
              }
            </button>

            {
              openProfile && (

                <div className="tm-mobile-dropdown">

                  {/* USER */}

                  <div className="tm-mobile-user">

                    <FaUserAlt />

                    <div className="tm-user-info">

                      <small className="fw-bold">
                        TM395315
                      </small>

                      <small>
                        SUNAINA
                      </small>

                    </div>

                  </div>

                  {/* PROFILE */}

                  <div className="tm-mobile-item">

                    <FaIdCard />

                    <span>
                      PROFILE
                    </span>

                  </div>

                  {/* LOGOUT */}

                  <div className="tm-mobile-item logout-mobile">

                    <FaSignOutAlt />

                    <span>
                      LOGOUT
                    </span>

                  </div>

                </div>

              )
            }

          </div>

        </div>

      </nav>

    </>
  );
};

export default DashNavbar;