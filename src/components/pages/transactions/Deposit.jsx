import React, { useState } from "react";
import DashSidebar from "../DashSidebar";
import DashNavbar from "../DashNavbar";
export default function Deposit() {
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

        .page {
          min-height: 100vh;
          background: #020817;
          display: flex;
        }

        .content {
          flex: 1;
          min-height: 100vh;
          position: relative;
          display: flex;
          justify-content: center;
          align-items: flex-start;
          padding-top: 100px;
        }

        .statusBtn {
          position: absolute;
          top: 40px;
          right: 50px;
          background: #4b5cf6;
          color: white;
          border: none;
          padding: 9px 20px;
          border-radius: 25px;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
        }

        .card {
          width: 493px;
          background: #1b1f2b;
          border-radius: 10px;
          overflow: hidden;
          box-shadow: 0 25px 40px rgba(120, 125, 190, 0.55);
        }

        .cardHeader {
          padding: 21px 20px 12px;
          border-bottom: 1px solid rgba(255,255,255,0.55);
        }

        .cardHeader h2 {
          color: white;
          font-size: 18px;
          font-weight: 700;
        }

        .cardBody {
          padding: 28px 16px 35px;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .cardBody label {
          color: white;
          font-size: 14px;
          margin-bottom: 6px;
        }

        .cardBody input {
          width: 216px;
          height: 40px;
          border-radius: 22px;
          border: 2px solid #4b5cf6;
          outline: none;
          padding: 0 15px;
          font-size: 15px;
          background: white;
        }

        .submitBtn {
          width: 100%;
          height: 33px;
          margin-top: 40px;
          border: none;
          border-radius: 18px;
          background: #4b5cf6;
          color: white;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
        }

        @media (max-width: 768px) {
          .content {
            padding: 100px 15px 30px;
          }

          .card {
            width: 100%;
          }

          .statusBtn {
            right: 20px;
          }
        }
      `}</style>

      <DashNavbar toggleSidebar={() => setOpenSidebar(true)} />

      <div className="page">
        <DashSidebar
          openSidebar={openSidebar}
          setOpenSidebar={setOpenSidebar}
        />

        <div className="content">
          <button className="statusBtn">View Status</button>

          <div className="card">
            <div className="cardHeader">
              <h2>Add Balance</h2>
            </div>

            <div className="cardBody">
              <label>USDT Value (Min. 10 USDT): *</label>
              <input type="text" />
              <button className="submitBtn">Submit</button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}