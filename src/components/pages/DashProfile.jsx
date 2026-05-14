// DashProfile.jsx

import React from "react";
import DashNavbar from "./DashNavbar";
import DashSidebar from "./DashSidebar";
import { useState } from "react";

import {
  FaUserCircle,
  FaMobileAlt,
  FaEnvelope,
  FaLock,
  FaWallet,
  FaPen,
  FaSyncAlt,
} from "react-icons/fa";

import "./dashProfile.css";
const DashProfile=() => {

   const [openSidebar, setOpenSidebar] = useState(false);

  return (
    <>
      
          <DashNavbar
        toggleSidebar={() => setOpenSidebar(true)}
      />


      <div className="dash-main-layout" style={{ display: "flex" }}>
        
        {/* SIDEBAR */}
         <DashSidebar
          openSidebar={openSidebar}
          setOpenSidebar={setOpenSidebar}
        />

        {/* PROFILE CONTENT */}
        <div className="dash-profile-wrapper" style={{ padding: "20px", color: "white" }}>

          <div className="dash-profile-card">

            <h2 className="dash-profile-title">
              Update Profile
            </h2>

            {/* ROW 1 */}
            <div className="dash-profile-row">
              <div className="dash-profile-left">
                <FaUserCircle />
                <span>Nickname</span>
              </div>

              <div className="dash-profile-right">
                sunaina
              </div>
            </div>

            {/* ROW 2 */}
            <div className="dash-profile-row">
              <div className="dash-profile-left">
                <FaMobileAlt />
                <span>Mobile Number</span>
              </div>

              <div className="dash-profile-right">
                6284961684
              </div>
            </div>

            {/* ROW 3 */}
            <div className="dash-profile-row">
              <div className="dash-profile-left">
                <FaEnvelope />
                <span>Email</span>
              </div>

              <div className="dash-profile-right">
                sunainasharma25082004@gmail.com
              </div>
            </div>

            {/* ROW 4 */}
            <div className="dash-profile-row">
              <div className="dash-profile-left">
                <FaLock />
                <span>Login Password</span>
              </div>

              <div className="dash-profile-right dash-flex-between">
                *****
                
                <button className="dash-profile-btn">
                  <FaPen />
                  Modify
                </button>
              </div>
            </div>

            {/* ROW 5 */}
            <div className="dash-profile-row border-none">
              <div className="dash-profile-left">
                <FaWallet />
                <span>
                  Wallet Address <br />
                  (USDT.BEP20)
                </span>
              </div>

              <div className="dash-profile-right dash-flex-between">
                -----------

                <button className="dash-profile-btn">
                  <FaSyncAlt />
                  Modify
                </button>
              </div>
            </div>

          </div>
        </div>
      </div>
    </>
  );
}

export default DashProfile;