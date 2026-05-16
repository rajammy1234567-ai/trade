// src/components/pages/network/TeamPackageHistory.jsx

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import DashNavbar from "../DashNavbar";
import DashSidebar from "../DashSidebar";
import { Search, Filter, ChevronLeft, ChevronRight } from "lucide-react";
import "./TeamPackageHistory.css";
import "../dashboard.css";

const allData = [
  { id: 1, date: "2025-01-05", totalUser: 20, fixed: 10, flexible: 10 },
  { id: 2, date: "2025-01-10", totalUser: 15, fixed: 8, flexible: 7 },
  { id: 3, date: "2025-01-20", totalUser: 30, fixed: 18, flexible: 12 },
  { id: 4, date: "2025-02-02", totalUser: 25, fixed: 13, flexible: 12 },
];

const TeamPackageHistory = ({ title = "Team Package History" }) => {
  const [openSidebar, setOpenSidebar] = useState(false);
  const [dateFilter, setDateFilter] = useState("all");
  const [searchText, setSearchText] = useState("");
  const [entries, setEntries] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);

  const filterByDate = (item) => {
    const itemDate = new Date(item.date);
    const today = new Date();
    if (dateFilter === "today") return itemDate.toDateString() === today.toDateString();
    if (dateFilter === "thisWeek") {
      const sevenDaysAgo = new Date();
      sevenDaysAgo.setDate(today.getDate() - 7);
      return itemDate >= sevenDaysAgo && itemDate <= today;
    }
    if (dateFilter === "thisMonth") {
      return itemDate.getMonth() === today.getMonth() && itemDate.getFullYear() === today.getFullYear();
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
  const currentData = filteredData.slice(startIndex, startIndex + entries);

  const totalFixed = filteredData.reduce((sum, item) => sum + item.fixed, 0);
  const totalFlexible = filteredData.reduce((sum, item) => sum + item.flexible, 0);
  const totalUsers = filteredData.reduce((sum, item) => sum + item.totalUser, 0);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.05 } }
  };

  const itemVariants = {
    hidden: { y: 15, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  return (
    <div className="premium-layout">
      <DashSidebar openSidebar={openSidebar} setOpenSidebar={setOpenSidebar} />
      
      <div className="premium-content-wrapper">
        <DashNavbar toggleSidebar={() => setOpenSidebar(true)} />
        
        <main className="premium-main-content">
          <motion.div variants={containerVariants} initial="hidden" animate="visible">
            <motion.div variants={itemVariants} className="mb-8">
              <h1 style={{ fontSize: '28px', fontWeight: 900, marginBottom: '8px' }}>{title}</h1>
              <p style={{ color: 'var(--text-muted)' }}>Detailed report of your team's package activations and status.</p>
            </motion.div>

            <motion.div variants={itemVariants} className="tph-stats mb-8">
              <div>
                <p>Fixed Yield</p>
                <span>{totalFixed}</span>
              </div>
              <div>
                <p>Flexible Yield</p>
                <span>{totalFlexible}</span>
              </div>
              <div>
                <p>Total Actives</p>
                <span>{totalUsers}</span>
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="card-premium">
              <div className="tph-table-top">
                <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                  <div style={{ position: 'relative' }}>
                    <Search size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                    <input
                      type="text"
                      placeholder="Search reports..."
                      style={{ paddingLeft: '36px', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--border)', borderRadius: '10px', height: '40px', color: 'white', width: '240px' }}
                      value={searchText}
                      onChange={(e) => { setSearchText(e.target.value); setCurrentPage(1); }}
                    />
                  </div>
                  
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Filter size={16} style={{ color: 'var(--text-muted)' }} />
                    <select
                      value={dateFilter}
                      onChange={(e) => { setDateFilter(e.target.value); setCurrentPage(1); }}
                      style={{ background: 'rgba(0,0,0,0.2)', border: '1px solid var(--border)', color: 'white', padding: '8px 12px', borderRadius: '10px' }}
                    >
                      <option value="all">All Dates</option>
                      <option value="today">Today</option>
                      <option value="thisWeek">This Week</option>
                      <option value="thisMonth">This Month</option>
                    </select>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span>Show</span>
                  <select
                    value={entries}
                    onChange={(e) => { setEntries(Number(e.target.value)); setCurrentPage(1); }}
                    style={{ background: 'rgba(0,0,0,0.2)', border: '1px solid var(--border)', color: 'white', padding: '6px 10px', borderRadius: '8px' }}
                  >
                    <option value={10}>10</option>
                    <option value={25}>25</option>
                    <option value={50}>50</option>
                  </select>
                  <span>Entries</span>
                </div>
              </div>

              <div className="tph-table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>S.No.</th>
                      <th>Date</th>
                      <th>Total Users</th>
                      <th>Fixed</th>
                      <th>Flexible</th>
                      <th>Net Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {currentData.length > 0 ? (
                      currentData.map((item, index) => (
                        <tr key={item.id}>
                          <td>{startIndex + index + 1}</td>
                          <td>{item.date}</td>
                          <td style={{ fontWeight: 700 }}>{item.totalUser}</td>
                          <td style={{ color: 'var(--primary)' }}>{item.fixed}</td>
                          <td style={{ color: 'var(--secondary)' }}>{item.flexible}</td>
                          <td style={{ fontWeight: 800 }}>{item.fixed + item.flexible}</td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="6" style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)' }}>No records found for this period.</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              <div className="tph-bottom">
                <p>
                  Showing <strong>{filteredData.length === 0 ? 0 : startIndex + 1}</strong> to <strong>{Math.min(startIndex + entries, filteredData.length)}</strong> of <strong>{filteredData.length}</strong> entries
                </p>
                <div className="tph-pagination">
                  <button disabled={currentPage === 1} onClick={() => setCurrentPage(currentPage - 1)} style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                    <ChevronLeft size={16} /> Previous
                  </button>
                  <button disabled={currentPage >= totalPages} onClick={() => setCurrentPage(currentPage + 1)} style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                    Next <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </main>
      </div>
    </div>
  );
};

export default TeamPackageHistory;