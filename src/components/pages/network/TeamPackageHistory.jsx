// TeamPackageHistory.jsx

import React, { useMemo, useState } from "react";
import DashNavbar from "../DashNavbar";
import DashSidebar from "../DashSidebar";
import "./TeamPackageHistory.css";

const allData = [
  {
    id: 1,
    date: "2025-01-05",
    totalUser: 20,
    fixed: 10,
    flexible: 10,
  },
  {
    id: 2,
    date: "2025-01-10",
    totalUser: 15,
    fixed: 8,
    flexible: 7,
  },
  {
    id: 3,
    date: "2025-01-20",
    totalUser: 30,
    fixed: 18,
    flexible: 12,
  },
  {
    id: 4,
    date: "2025-02-02",
    totalUser: 25,
    fixed: 13,
    flexible: 12,
  },
];

const TeamPackageHistory = () => {
  const [openSidebar, setOpenSidebar] = useState(false);

  const [dateFilter, setDateFilter] = useState("all");
  const [searchText, setSearchText] = useState("");
  const [entries, setEntries] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);

  const filterByDate = (item) => {
    const itemDate = new Date(item.date);
    const today = new Date();

    if (dateFilter === "today") {
      return itemDate.toDateString() === today.toDateString();
    }

    if (dateFilter === "thisWeek") {
      const sevenDaysAgo = new Date();
      sevenDaysAgo.setDate(today.getDate() - 7);
      return itemDate >= sevenDaysAgo && itemDate <= today;
    }

    if (dateFilter === "thisMonth") {
      return (
        itemDate.getMonth() === today.getMonth() &&
        itemDate.getFullYear() === today.getFullYear()
      );
    }

    return true;
  };

  const filteredData = useMemo(() => {
    return allData.filter((item) => {
      const search = searchText.toLowerCase();

      const searchMatch =
        item.date.toLowerCase().includes(search) ||
        String(item.totalUser).includes(search) ||
        String(item.fixed).includes(search) ||
        String(item.flexible).includes(search);

      return filterByDate(item) && searchMatch;
    });
  }, [dateFilter, searchText]);

  const totalPages = Math.ceil(filteredData.length / entries);

  const startIndex = (currentPage - 1) * entries;
  const endIndex = startIndex + entries;

  const currentData = filteredData.slice(startIndex, endIndex);

  const totalFixed = filteredData.reduce((sum, item) => sum + item.fixed, 0);
  const totalFlexible = filteredData.reduce((sum, item) => sum + item.flexible, 0);
  const totalUsers = filteredData.reduce((sum, item) => sum + item.totalUser, 0);

  const handleSearch = () => {
    setCurrentPage(1);
  };

  return (
    <>
      <DashNavbar toggleSidebar={() => setOpenSidebar(true)} />

      <div className="dash-main-layout" style={{ display: "flex" }}>
        <DashSidebar
          openSidebar={openSidebar}
          setOpenSidebar={setOpenSidebar}
        />

        <div className="tph-page">
          <div className="tph-card">
            <h3>Team Package History</h3>

            <div className="tph-line"></div>

            <div className="tph-filter">
              <label>Date :</label>

              <div className="tph-filter-row">
                <select
                  value={dateFilter}
                  onChange={(e) => {
                    setDateFilter(e.target.value);
                    setCurrentPage(1);
                  }}
                >
                  <option value="all">All</option>
                  <option value="today">Today</option>
                  <option value="thisWeek">This Week</option>
                  <option value="thisMonth">This Month</option>
                </select>

                <button onClick={handleSearch}>Search</button>
              </div>
            </div>

            <div className="tph-stats">
              <div>
                <p>Fixed</p>
                <span>{totalFixed}</span>
              </div>

              <div>
                <p>Flexible</p>
                <span>{totalFlexible}</span>
              </div>

              <div>
                <p>Total</p>
                <span>{totalUsers}</span>
              </div>
            </div>

            <div className="tph-table-top">
              <div>
                Search:
                <input
                  type="text"
                  value={searchText}
                  onChange={(e) => {
                    setSearchText(e.target.value);
                    setCurrentPage(1);
                  }}
                />
              </div>

              <div>
                Show
                <select
                  value={entries}
                  onChange={(e) => {
                    setEntries(Number(e.target.value));
                    setCurrentPage(1);
                  }}
                >
                  <option value={10}>10</option>
                  <option value={20}>20</option>
                  <option value={50}>50</option>
                </select>
                entries
              </div>
            </div>

            <div className="tph-table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>S.No.</th>
                    <th>Date</th>
                    <th>Total User</th>
                    <th>Fixed</th>
                    <th>Flexible</th>
                    <th>Total</th>
                  </tr>
                </thead>

                <tbody>
                  {currentData.length > 0 ? (
                    currentData.map((item, index) => (
                      <tr key={item.id}>
                        <td>{startIndex + index + 1}</td>
                        <td>{item.date}</td>
                        <td>{item.totalUser}</td>
                        <td>{item.fixed}</td>
                        <td>{item.flexible}</td>
                        <td>{item.fixed + item.flexible}</td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="6">No data found</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <div className="tph-bottom">
              <p>
                Showing{" "}
                {filteredData.length === 0 ? 0 : startIndex + 1} to{" "}
                {Math.min(endIndex, filteredData.length)} of{" "}
                {filteredData.length} entries
              </p>

              <div className="tph-pagination">
                <button
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage(currentPage - 1)}
                >
                  Previous
                </button>

                <button
                  disabled={currentPage === totalPages || totalPages === 0}
                  onClick={() => setCurrentPage(currentPage + 1)}
                >
                  Next
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default TeamPackageHistory;