// src/pages/Dashboard.jsx

import React, { useState } from "react";

import {
  FaUser,
  FaWallet,
  FaMoneyBillWave,
  FaClipboardList,
  FaBell,
  FaWhatsapp,
  FaFacebookF,
  FaLinkedinIn,
  FaTwitter,
  FaEnvelope,
  FaLink,
  FaChartPie,
  FaClock,
  FaUsers,
  FaSitemap,
  FaGift,
  FaShareAlt,
  FaLevelUpAlt,
  FaCrown,
} from "react-icons/fa";

import "./dashboard.css";

import DashSidebar from "./DashSidebar";
import DashNavbar from "./DashNavbar";

const DashboardLayout = () => {

  const [openSidebar, setOpenSidebar] = useState(false);

  return (
    <>

      {/* TOP NAVBAR */}
      <DashNavbar
        toggleSidebar={() => setOpenSidebar(true)}
      />

      <div
        className="tm-dashboard"
        style={{ display: "flex" }}
      >

        {/* SIDEBAR */}
        <DashSidebar
          openSidebar={openSidebar}
          setOpenSidebar={setOpenSidebar}
        />

        {/* MAIN CONTENT */}
        <div
          className="tm-main"
          style={{
            width: "100%",
            padding: "20px",
          }}
        >

          {/* TOPBAR */}

          <div className="tm-topbar">

            <h4>Dashboard</h4>

            <div className="tm-top-right">

              <div className="tm-socials">
                <FaWhatsapp />
                <FaFacebookF />
                <FaLinkedinIn />
                <FaTwitter />
              </div>

              <div className="tm-profile">
                <span>TM395315</span>
                <strong>SUNAINA</strong>
              </div>

            </div>

          </div>

          {/* WELCOME */}

          <div className="tm-welcome">
            🚀 Welcome to Trade Meta
          </div>

          {/* PROFILE INFO */}

          <div className="row g-4 mt-2">

            <div className="col-lg-4">
              <div className="tm-card">
                <FaUser className="tm-card-icon" />
                <p>ID TM395315</p>
              </div>
            </div>

            <div className="col-lg-4">
              <div className="tm-card">
                <FaEnvelope className="tm-card-icon" />
                <p>sunaina@gmail.com</p>
              </div>
            </div>

            <div className="col-lg-4">
              <div className="tm-card">
                <FaLink className="tm-card-icon" />
                <p>Referral Link Available</p>
              </div>
            </div>

          </div>

          {/* BUTTONS */}

          <div className="row g-4 mt-3">

            <div className="col-lg-4">
              <button className="tm-action-btn blue-btn">
                Add Fund
              </button>
            </div>

            <div className="col-lg-4">
              <button className="tm-action-btn orange-btn">
                Activate ID
              </button>
            </div>

            <div className="col-lg-4">
              <button className="tm-action-btn blue-btn">
                Withdrawal
              </button>
            </div>

          </div>

          {/* NOTIFICATIONS */}

          <div className="tm-notification mt-5">

            <h5>
              <FaBell /> Notifications
            </h5>

            <div className="tm-notification-box"></div>

          </div>

          {/* WALLET OVERVIEW */}

          <div className="mt-5">

            <h5 className="tm-section-title">
              <FaWallet /> Wallet Overview
            </h5>

            <div className="row g-4 mt-2">

              <div className="col-lg-3 col-md-6">
                <div className="tm-wallet-card blue-gradient">
                  <FaWallet />
                  <h6>Earning Balance</h6>
                  <h3>$0.00</h3>
                </div>
              </div>

              <div className="col-lg-3 col-md-6">
                <div className="tm-wallet-card yellow-gradient">
                  <FaChartPie />
                  <h6>Activation Balance</h6>
                  <h3>$0.00</h3>
                </div>
              </div>

              <div className="col-lg-3 col-md-6">
                <div className="tm-wallet-card pink-gradient">
                  <FaClipboardList />
                  <h6>Investment</h6>
                  <h3>$0</h3>
                </div>
              </div>

              <div className="col-lg-3 col-md-6">
                <div className="tm-wallet-card purple-gradient">
                  <FaClock />
                  <h6>Per Day</h6>
                  <h3>$0.00</h3>
                </div>
              </div>

            </div>

          </div>

          {/* EARNING CAPPING */}

          <div className="tm-meter-section mt-5">

            <h5 className="tm-section-title">
              💰 Earning Capping Meter
            </h5>

            <div className="tm-meter-box">

              <div className="tm-meter-circle">

                <div className="tm-inner-circle">

                  <p>Your Earn Capping</p>

                  <h4>$0</h4>

                  <span>Your Earning</span>

                  <h5>$0</h5>

                </div>

              </div>

            </div>

          </div>

          {/* NETWORK METRICS */}

          <div className="mt-5">

            <h5 className="tm-section-title">
              👥 Network Metrics
            </h5>

            <div className="row g-4 mt-2">

              <div className="col-lg-2 col-md-4 col-6">
                <div className="tm-small-card pink-card">
                  <FaCrown />
                  <h6>Reward Rank</h6>
                  <p>N/A</p>
                </div>
              </div>

              <div className="col-lg-2 col-md-4 col-6">
                <div className="tm-small-card blue-card">
                  <FaUsers />
                  <h6>Directs</h6>
                  <p>0 / 0</p>
                </div>
              </div>

              <div className="col-lg-2 col-md-4 col-6">
                <div className="tm-small-card red-card">
                  <FaSitemap />
                  <h6>Total Team</h6>
                  <p>0 / 0</p>
                </div>
              </div>

              <div className="col-lg-2 col-md-4 col-6">
                <div className="tm-small-card green-card">
                  <FaShareAlt />
                  <h6>Leg A</h6>
                  <p>$0.00</p>
                </div>
              </div>

              <div className="col-lg-2 col-md-4 col-6">
                <div className="tm-small-card orange-card">
                  <FaShareAlt />
                  <h6>Leg B</h6>
                  <p>$0.00</p>
                </div>
              </div>

              <div className="col-lg-2 col-md-4 col-6">
                <div className="tm-small-card purple-card">
                  <FaShareAlt />
                  <h6>Leg C</h6>
                  <p>$0.00</p>
                </div>
              </div>

            </div>

          </div>

          {/* EARNING FLOW */}

          <div className="mt-5">

            <h5 className="tm-section-title">
              💸 Earning Flow
            </h5>

            <div className="row g-4 mt-2">

              <div className="col-lg col-md-6">
                <div className="tm-flow-card flow1">
                  <FaShareAlt />
                  <h6>Referral</h6>
                  <h4>$0.00</h4>
                </div>
              </div>

              <div className="col-lg col-md-6">
                <div className="tm-flow-card flow2">
                  <FaMoneyBillWave />
                  <h6>Cashback</h6>
                  <h4>$0.00</h4>
                </div>
              </div>

              <div className="col-lg col-md-6">
                <div className="tm-flow-card flow3">
                  <FaLevelUpAlt />
                  <h6>Level</h6>
                  <h4>$0.00</h4>
                </div>
              </div>

              <div className="col-lg col-md-6">
                <div className="tm-flow-card flow4">
                  <FaGift />
                  <h6>Reward</h6>
                  <h4>$0.00</h4>
                </div>
              </div>

              <div className="col-lg col-md-6">
                <div className="tm-flow-card flow5">
                  <FaCrown />
                  <h6>Royalty Rank Incentive</h6>
                  <h4>$0.00</h4>
                </div>
              </div>

            </div>

          </div>

          {/* PACKAGE HISTORY */}

          <div className="mt-5 mb-5">

            <h5 className="tm-section-title">
              📦 Package History
            </h5>

            <div className="tm-notification-box"></div>

          </div>

        </div>

      </div>

    </>
  );
};

export default DashboardLayout;