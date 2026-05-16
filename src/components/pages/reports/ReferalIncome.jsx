// src/components/pages/reports/ReferalIncome.jsx

import React, { useState, useMemo } from "react";
import DashSidebar from "../DashSidebar";
import DashNavbar from "../DashNavbar";
import { motion } from "framer-motion";
import { Search, Filter, ChevronLeft, ChevronRight, Download } from "lucide-react";
import "../dashboard.css";
import "../network/TeamPackageHistory.css";

const ReferalIncome = () => {
  const [openSidebar, setOpenSidebar] = useState(false);
  const [search, setSearch] = useState("");
  const [entries, setEntries] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);

  const reportData = [
    { id: 1, date: "2025-01-01", user: "TM12345", amount: "50.00", status: "Paid" },
    { id: 2, date: "2025-01-05", user: "TM67890", amount: "25.00", status: "Paid" },
  ];

  const filteredData = useMemo(() => {
    return reportData.filter((item) =>
      `${item.date} ${item.user} ${item.status}`.toLowerCase().includes(search.toLowerCase())
    );
  }, [search, reportData]);

  const totalPages = Math.ceil(filteredData.length / entries) || 1;
  const startIndex = (currentPage - 1) * entries;
  const paginatedData = filteredData.slice(startIndex, startIndex + entries);

  return (
    <div className="premium-layout">
      <DashSidebar openSidebar={openSidebar} setOpenSidebar={setOpenSidebar} />
      <div className="premium-content-wrapper">
        <DashNavbar toggleSidebar={() => setOpenSidebar(true)} />
        <main className="premium-main-content">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
              <div>
                <h1 style={{ fontSize: '28px', fontWeight: 900 }}>Referral Income</h1>
                <p style={{ color: 'var(--text-muted)' }}>Track all your earnings from direct referrals.</p>
              </div>
              <button className="btn-action btn-action-secondary" style={{ padding: '10px 20px' }}>
                <Download size={16} /> Export CSV
              </button>
            </div>

            <div className="card-premium">
              <div className="tph-table-top">
                <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                  <div style={{ position: 'relative' }}>
                    <Search size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                    <input
                      type="text"
                      placeholder="Search users..."
                      style={{ paddingLeft: '36px', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--border)', borderRadius: '10px', height: '40px', color: 'white' }}
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                    />
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span>Show</span>
                  <select
                    value={entries}
                    onChange={(e) => setEntries(Number(e.target.value))}
                    style={{ background: 'rgba(0,0,0,0.2)', border: '1px solid var(--border)', color: 'white', padding: '6px 10px', borderRadius: '8px' }}
                  >
                    <option value={10}>10</option>
                    <option value={25}>25</option>
                    <option value={50}>50</option>
                  </select>
                </div>
              </div>

              <div className="tph-table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>S.No.</th>
                      <th>Date</th>
                      <th>User ID</th>
                      <th>Amount</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {paginatedData.length > 0 ? (
                      paginatedData.map((item, index) => (
                        <tr key={item.id}>
                          <td>{startIndex + index + 1}</td>
                          <td>{item.date}</td>
                          <td style={{ color: 'var(--primary)', fontWeight: 700 }}>{item.user}</td>
                          <td style={{ fontWeight: 800 }}>${item.amount}</td>
                          <td>
                            <span className="status-active" style={{ fontSize: '10px' }}>{item.status}</span>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="5" style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)' }}>No referral income records found.</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              <div className="tph-bottom">
                <p>Showing {filteredData.length === 0 ? 0 : startIndex + 1} to {Math.min(startIndex + entries, filteredData.length)} of {filteredData.length} entries</p>
                <div className="tph-pagination">
                  <button disabled={currentPage === 1} onClick={() => setCurrentPage(currentPage - 1)}><ChevronLeft size={16} /></button>
                  <button disabled={currentPage >= totalPages} onClick={() => setCurrentPage(currentPage + 1)}><ChevronRight size={16} /></button>
                </div>
              </div>
            </div>
          </motion.div>
        </main>
      </div>
    </div>
  );
};

export default ReferalIncome;