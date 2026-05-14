import React, { useState } from "react";
import DashSidebar from "../DashSidebar";
import DashNavbar from "../DashNavbar";

export default function Withdrawl() {
  const [openSidebar, setOpenSidebar] = useState(false);

  return (
    <>
      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          font-family: "Poppins", sans-serif;
          background: #020817;
        }

        .withdraw-page {
          min-height: 100vh;
          background: #020817;
          display: flex;
        }

        .withdraw-content {
          flex: 1;
          min-height: 100vh;
          display: flex;
          justify-content: center;
          align-items: flex-start;
          padding-top: 55px;
        }

        .withdraw-card {
          width: 485px;
          background: #1b1f2b;
          border-radius: 10px;
          overflow: hidden;
          box-shadow: 0 25px 40px rgba(120, 125, 190, 0.55);
        }

        .withdraw-header {
          padding: 20px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.55);
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .withdraw-header h2 {
          color: white;
          font-size: 19px;
          font-weight: 700;
        }

        .view-status {
          color: #6df3ff;
          text-decoration: none;
          font-size: 15px;
          font-weight: 500;
          cursor: pointer;
        }

        .withdraw-body {
          padding: 12px 18px 30px;
        }

        .withdraw-body p {
          color: #fff000;
          font-size: 15px;
          font-weight: 500;
        }

        @media (max-width: 768px) {
          .withdraw-content {
            padding: 80px 15px 30px;
          }

          .withdraw-card {
            width: 100%;
          }
        }
      `}</style>

      <DashNavbar toggleSidebar={() => setOpenSidebar(true)} />

      <div className="withdraw-page">
        <DashSidebar
          openSidebar={openSidebar}
          setOpenSidebar={setOpenSidebar}
        />

        <div className="withdraw-content">
          <div className="withdraw-card">
            <div className="withdraw-header">
              <h2>Withdrawal Earning</h2>
              <span className="view-status">○ View Status</span>
            </div>

            <div className="withdraw-body">
              <p>This facility will be available on 6th and 21th of Every Month</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}