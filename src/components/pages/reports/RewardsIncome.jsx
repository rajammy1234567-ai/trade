import React, { useState } from "react";
import DashSidebar from "../DashSidebar";
import DashNavbar from "../DashNavbar";

export default function RewardsIncome() {
  const [openSidebar, setOpenSidebar] = useState(false);
  const [search, setSearch] = useState("");
  const [entries, setEntries] = useState(50);
  const [currentPage, setCurrentPage] = useState(1);

  const rewardData = [
    { id: 1, rank: "Pearl", business: "$5000", reward: "$50", status: "Pending", date: "" },
    { id: 2, rank: "Sapphire", business: "$12500", reward: "$100", status: "Pending", date: "" },
    { id: 3, rank: "Ruby", business: "$25000", reward: "$250", status: "Pending", date: "" },
    { id: 4, rank: "Emerald", business: "$50000", reward: "$500", status: "Pending", date: "" },
    { id: 5, rank: "Platinum", business: "$100000", reward: "$1000", status: "Pending", date: "" },
    { id: 6, rank: "Diamond", business: "$250000", reward: "$2500", status: "Pending", date: "" },
    { id: 7, rank: "Blue Diamond", business: "$500000", reward: "$5000", status: "Pending", date: "" },
    { id: 8, rank: "Green Diamond", business: "$1000000", reward: "$10000", status: "Pending", date: "" },
    { id: 9, rank: "Crown Diamond", business: "$2500000", reward: "$25000", status: "Pending", date: "" },
    { id: 10, rank: "Vice President", business: "$5000000", reward: "$50000", status: "Pending", date: "" },
    { id: 11, rank: "Global Vice President", business: "$10000000", reward: "$100000", status: "Pending", date: "" },
  ];

  const filteredData = rewardData.filter((item) =>
    `${item.id} ${item.rank} ${item.business} ${item.reward} ${item.status} ${item.date}`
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

        .reward-page {
          min-height: 100vh;
          background: #020817;
          display: flex;
        }

        .reward-content {
          flex: 1;
          min-height: 100vh;
          padding: 44px 32px 40px;
        }

        .reward-card {
          width: 100%;
          background: #1b1f2b;
          border-radius: 8px;
          overflow: hidden;
          box-shadow: 0 25px 40px rgba(120, 125, 190, 0.55);
        }

        .reward-header {
          padding: 17px 16px 12px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.65);
        }

        .reward-header h2 {
          color: white;
          font-size: 15px;
          font-weight: 700;
        }

        .reward-body {
          padding: 10px 13px 10px;
        }

        .reward-controls {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 12px;
          color: white;
          font-size: 11px;
          font-weight: 700;
        }

        .search-box {
          display: flex;
          align-items: center;
          gap: 4px;
        }

        .search-box input {
          width: 103px;
          height: 18px;
          border-radius: 7px;
          border: 2px solid #4b5cf6;
          outline: none;
          padding: 0 8px;
          font-size: 11px;
        }

        .entries-box {
          display: flex;
          align-items: center;
          gap: 7px;
        }

        .entries-box select {
          width: 50px;
          height: 21px;
          border-radius: 7px;
          border: 1px solid #dcdcdc;
          outline: none;
          padding-left: 8px;
          font-size: 11px;
        }

        .table-wrapper {
          width: 100%;
          overflow-x: auto;
        }

        table {
          width: 100%;
          border-collapse: collapse;
          border: 1px solid rgba(255,255,255,0.8);
          color: white;
          table-layout: fixed;
        }

        thead {
          background: #080b12;
        }

        th {
          padding: 9px 4px;
          text-align: left;
          font-size: 11px;
          font-weight: 700;
          border-right: 1px solid rgba(255,255,255,0.75);
          white-space: nowrap;
        }

        td {
          padding: 8px 4px;
          text-align: left;
          font-size: 11px;
          color: white;
          border-right: 1px solid rgba(255,255,255,0.75);
          border-top: 1px solid rgba(255,255,255,0.75);
          white-space: nowrap;
        }

        th:last-child,
        td:last-child {
          border-right: none;
        }

        .sno-col {
          width: 70px;
        }

        .rank-col {
          width: 120px;
        }

        .business-col {
          width: 95px;
        }

        .reward-col {
          width: 95px;
        }

        .status-col {
          width: 55px;
        }

        .date-col {
          width: auto;
        }

        .sort-icon {
          float: right;
          opacity: 0.55;
          font-size: 10px;
        }

        .reward-bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: 15px;
          color: white;
          font-size: 12px;
        }

        .pagination {
          display: flex;
        }

        .page-btn {
          background: white;
          color: #6c757d;
          border: 1px solid #ddd;
          padding: 7px 10px;
          cursor: pointer;
          font-size: 12px;
        }

        .page-number {
          background: #5b36b8;
          color: white;
          border: 1px solid #5b36b8;
          padding: 7px 10px;
          font-size: 12px;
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
          .reward-content {
            padding: 90px 15px 30px;
          }

          .reward-controls,
          .reward-bottom {
            flex-direction: column;
            align-items: flex-start;
            gap: 12px;
          }

          table {
            min-width: 900px;
          }
        }
      `}</style>

      <DashNavbar toggleSidebar={() => setOpenSidebar(true)} />

      <div className="reward-page">
        <DashSidebar
          openSidebar={openSidebar}
          setOpenSidebar={setOpenSidebar}
        />

        <div className="reward-content">
          <div className="reward-card">
            <div className="reward-header">
              <h2>Rewards</h2>
            </div>

            <div className="reward-body">
              <div className="reward-controls">
                <div className="search-box">
                  <span>Search:</span>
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
                  <span>Show</span>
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
                  <span>entries</span>
                </div>
              </div>

              <div className="table-wrapper">
                <table>
                  <thead>
                    <tr>
                      <th className="sno-col">S.No. <span className="sort-icon">↕</span></th>
                      <th className="rank-col">Rank <span className="sort-icon">↕</span></th>
                      <th className="business-col">Business <span className="sort-icon">↕</span></th>
                      <th className="reward-col">Reward <span className="sort-icon">↕</span></th>
                      <th className="status-col">Status <span className="sort-icon">↕</span></th>
                      <th className="date-col">Date of Achievement <span className="sort-icon">↕</span></th>
                    </tr>
                  </thead>

                  <tbody>
                    {paginatedData.length > 0 ? (
                      paginatedData.map((item) => (
                        <tr key={item.id}>
                          <td>{item.id}</td>
                          <td>{item.rank}</td>
                          <td>{item.business}</td>
                          <td>{item.reward}</td>
                          <td>{item.status}</td>
                          <td>{item.date}</td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="6" style={{ textAlign: "center" }}>
                          No data found
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              <div className="reward-bottom">
                <p>
                  Showing {showingStart} to {showingEnd} of {filteredData.length} entries
                </p>

                <div className="pagination">
                  <button
                    className="page-btn"
                    disabled={currentPage === 1}
                    onClick={() => setCurrentPage(currentPage - 1)}
                  >
                    Previous
                  </button>

                  <span className="page-number">{currentPage}</span>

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