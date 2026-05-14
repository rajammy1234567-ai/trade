import React, { useState } from "react";
import DashSidebar from "../DashSidebar";
import DashNavbar from "../DashNavbar";

export default function TransactionStatement() {
  const [openSidebar, setOpenSidebar] = useState(false);
  const [search, setSearch] = useState("");
  const [entries, setEntries] = useState(50);
  const [currentPage, setCurrentPage] = useState(1);

  const depositData = [
    // Example data add karna ho to yahan add karo
    { id: 1, date: "2025-01-01", usdt: "100", status: "Approved" },
  ];

  const filteredData = depositData.filter((item) =>
    `${item.date} ${item.usdt} ${item.status}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const totalPages = Math.ceil(filteredData.length / entries) || 1;
  const startIndex = (currentPage - 1) * entries;
  const paginatedData = filteredData.slice(startIndex, startIndex + entries);

  const showingStart = filteredData.length === 0 ? 0 : startIndex + 1;
  const showingEnd = Math.min(startIndex + entries, filteredData.length);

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

        .deposit-page {
          min-height: 100vh;
          background: #020817;
          display: flex;
        }

        .deposit-content {
          flex: 1;
          min-height: 100vh;
          padding: 102px 50px 40px;
          position: relative;
        }

        .add-new-btn {
          position: absolute;
          top: 58px;
          right: 50px;
          background: #4b5cf6;
          color: white;
          border: none;
          padding: 9px 18px;
          border-radius: 25px;
          font-size: 15px;
          font-weight: 600;
          cursor: pointer;
        }

        .report-card {
          width: 100%;
          min-height: 407px;
          background: #1b1f2b;
          border-radius: 10px;
          overflow: hidden;
          box-shadow: 0 25px 40px rgba(120, 125, 190, 0.55);
        }

        .report-header {
          padding: 17px 20px 12px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.65);
        }

        .report-header h2 {
          color: white;
          font-size: 20px;
          font-weight: 700;
        }

        .report-body {
          padding: 12px 15px 25px;
        }

        .table-controls {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 18px;
          color: white;
          font-size: 15px;
        }

        .search-box {
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .search-box input {
          width: 144px;
          height: 24px;
          border-radius: 9px;
          border: 2px solid #4b5cf6;
          outline: none;
          padding: 0 10px;
          font-size: 14px;
        }

        .entries-box {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .entries-box select {
          width: 62px;
          height: 27px;
          border-radius: 7px;
          border: 1px solid #dcdcdc;
          outline: none;
          padding-left: 8px;
          font-size: 14px;
        }

        table {
          width: 100%;
          border-collapse: collapse;
          border: 1px solid rgba(255,255,255,0.8);
          color: white;
        }

        thead {
          background: #080b12;
        }

        th {
          padding: 11px 5px;
          text-align: left;
          font-size: 14px;
          font-weight: 700;
        }

        td {
          padding: 11px 5px;
          text-align: center;
          font-size: 15px;
          color: white;
        }

        tbody tr {
          background: #1b1f2b;
        }

        .date-col {
          width: 44%;
        }

        .usdt-col {
          width: 13%;
        }

        .status-col {
          width: 43%;
        }

        .bottom-area {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: 21px;
          color: white;
          font-size: 15px;
        }

        .pagination {
          display: flex;
        }

        .page-btn {
          background: white;
          color: #6c757d;
          border: 1px solid #ddd;
          padding: 8px 13px;
          cursor: pointer;
          font-size: 14px;
        }

        .page-btn:first-child {
          border-radius: 4px 0 0 4px;
        }

        .page-btn:last-child {
          border-radius: 0 4px 4px 0;
        }

        .page-btn:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        @media (max-width: 768px) {
          .deposit-content {
            padding: 95px 15px 30px;
          }

          .add-new-btn {
            right: 15px;
            top: 55px;
          }

          .table-controls,
          .bottom-area {
            flex-direction: column;
            align-items: flex-start;
            gap: 15px;
          }

          table {
            min-width: 650px;
          }

          .table-wrapper {
            overflow-x: auto;
          }
        }
      `}</style>

      <DashNavbar toggleSidebar={() => setOpenSidebar(true)} />

      <div className="deposit-page">
        <DashSidebar
          openSidebar={openSidebar}
          setOpenSidebar={setOpenSidebar}
        />

        <div className="deposit-content">
          <button className="add-new-btn">✚ Add New</button>

          <div className="report-card">
            <div className="report-header">
              <h2>Transaction Summary Report</h2>
            </div>

            <div className="report-body">
              <div className="table-controls">
                <div className="search-box">
                  <strong>Search:</strong>
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => {
                      setSearch(e.target.value);
                      setCurrentPage(1);
                    }}
                  />
                </div>

                <div className="entries-box">
                  <strong>Show</strong>
                  <select
                    value={entries}
                    onChange={(e) => {
                      setEntries(Number(e.target.value));
                      setCurrentPage(1);
                    }}
                  >
                    <option value={10}>10</option>
                    <option value={25}>25</option>
                    <option value={50}>50</option>
                    <option value={100}>100</option>
                  </select>
                  <strong>entries</strong>
                </div>
              </div>

              <div className="table-wrapper">
                <table>
                  <thead>
                    <tr>
                      <th className="date-col">Date</th>
                      <th className="usdt-col">↕ USDT Value</th>
                      <th className="status-col">Status</th>
                    </tr>
                  </thead>

                  <tbody>
                    {paginatedData.length > 0 ? (
                      paginatedData.map((item) => (
                        <tr key={item.id}>
                          <td>{item.date}</td>
                          <td>{item.usdt}</td>
                          <td>{item.status}</td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="3">No data found</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              <div className="bottom-area">
                <p>
                  Showing {showingStart} to {showingEnd} of{" "}
                  {filteredData.length} entries
                </p>

                <div className="pagination">
                  <button
                    className="page-btn"
                    disabled={currentPage === 1}
                    onClick={() => setCurrentPage(currentPage - 1)}
                  >
                    Previous
                  </button>

                  <button
                    className="page-btn"
                    disabled={currentPage === totalPages}
                    onClick={() => setCurrentPage(currentPage + 1)}
                  >
                    Next
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}