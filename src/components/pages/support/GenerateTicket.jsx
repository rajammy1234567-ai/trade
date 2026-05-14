import React, { useState } from "react";
import DashSidebar from "../DashSidebar";
import DashNavbar from "../DashNavbar";

export default function GenerateTicket() {
  const [openSidebar, setOpenSidebar] = useState(false);
  const [subject, setSubject] = useState("");
  const [query, setQuery] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log({
      subject,
      query,
    });

    alert("Ticket submitted successfully");
    setSubject("");
    setQuery("");
  };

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

        .ticket-page {
          min-height: 100vh;
          background: #020817;
          display: flex;
        }

        .ticket-content {
          flex: 1;
          min-height: 100vh;
          display: flex;
          justify-content: center;
          align-items: flex-start;
          padding-top: 45px;
        }

        .ticket-card {
          width: 728px;
          background: #1b1f2b;
          border-radius: 8px;
          overflow: hidden;
          box-shadow: 0 25px 40px rgba(120, 125, 190, 0.55);
        }

        .ticket-header {
          padding: 12px 14px 14px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.65);
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .ticket-header h2 {
          color: white;
          font-size: 15px;
          font-weight: 700;
        }

        .status-btn {
          border: none;
          background: #4b5cf6;
          color: white;
          padding: 7px 10px;
          border-radius: 18px;
          font-size: 12px;
          font-weight: 600;
          cursor: pointer;
        }

        .ticket-form {
          padding: 9px 12px 15px;
        }

        .form-group {
          margin-bottom: 13px;
        }

        .form-group label {
          display: block;
          color: white;
          font-size: 12px;
          margin-bottom: 4px;
        }

        .form-group input {
          width: 100%;
          height: 30px;
          border-radius: 18px;
          border: 2px solid #4b5cf6;
          outline: none;
          padding: 0 15px;
          font-size: 14px;
          background: white;
        }

        .form-group textarea {
          width: 100%;
          height: 37px;
          border-radius: 18px;
          border: 1px solid #e5e5e5;
          outline: none;
          padding: 8px 15px;
          font-size: 14px;
          resize: none;
          background: white;
        }

        .submit-btn {
          width: 100%;
          height: 26px;
          margin-top: 28px;
          border: none;
          border-radius: 18px;
          background: #4b5cf6;
          color: white;
          font-size: 12px;
          font-weight: 600;
          cursor: pointer;
        }

        @media (max-width: 768px) {
          .ticket-content {
            padding: 90px 15px 30px;
          }

          .ticket-card {
            width: 100%;
          }
        }
      `}</style>

      <DashNavbar toggleSidebar={() => setOpenSidebar(true)} />

      <div className="ticket-page">
        <DashSidebar
          openSidebar={openSidebar}
          setOpenSidebar={setOpenSidebar}
        />

        <div className="ticket-content">
          <div className="ticket-card">
            <div className="ticket-header">
              <h2>New Ticket</h2>
              <button className="status-btn">View Ticket Status</button>
            </div>

            <form className="ticket-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Subject *</label>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label>Your Query: *</label>
                <textarea
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  required
                />
              </div>

              <button className="submit-btn" type="submit">
                Submit
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}