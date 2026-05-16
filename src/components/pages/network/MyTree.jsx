// src/components/pages/network/MyTree.jsx

import React, { useState } from 'react';
import { motion } from "framer-motion";
import DashNavbar from "../DashNavbar";
import DashSidebar from "../DashSidebar";
import { User, ZoomIn, ZoomOut, Maximize } from "lucide-react";
import "./mytree.css";
import "../dashboard.css";

const TreeNode = ({ data }) => {
  return (
    <div className="tree-node">
      <div className={`node-content ${data.empty ? 'empty' : ''}`}>
        <div className="node-avatar">
          {data.empty ? '?' : data.name?.charAt(0)}
        </div>
        <div className="node-id">{data.id || 'Available'}</div>
        <div className="node-name">{data.name || 'Empty Spot'}</div>
        {!data.empty && (
          <div className="node-status" style={{ color: data.status === 'Active' ? '#22c55e' : '#ef4444' }}>
            {data.status}
          </div>
        )}
      </div>
      {data.children && data.children.length > 0 && (
        <div className="children">
          {data.children.map((child, idx) => (
            <TreeNode key={idx} data={child} />
          ))}
        </div>
      )}
    </div>
  );
};

const MyTree = () => {
  const [openSidebar, setOpenSidebar] = useState(false);
  const [zoom, setZoom] = useState(1);

  // Example Tree Data
  const treeData = {
    id: "TM1000",
    name: "Master Trader",
    status: "Active",
    children: [
      {
        id: "TM1001",
        name: "John Doe",
        status: "Active",
        children: [
          { id: "TM1005", name: "Alex Brown", status: "Active", children: [] },
          { id: "TM1006", name: "Sara White", status: "Inactive", children: [] }
        ]
      },
      {
        id: "TM1002",
        name: "Jane Smith",
        status: "Active",
        children: [
          { id: "TM1007", name: "Bob Green", status: "Active", children: [] },
          { empty: true }
        ]
      }
    ]
  };

  return (
    <div className="premium-layout">
      <DashSidebar openSidebar={openSidebar} setOpenSidebar={setOpenSidebar} />
      <div className="premium-content-wrapper">
        <DashNavbar toggleSidebar={() => setOpenSidebar(true)} />
        <main className="premium-main-content">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
              <div>
                <h1 style={{ fontSize: '28px', fontWeight: 900 }}>Genealogy Tree</h1>
                <p style={{ color: 'var(--text-muted)' }}>Visualize your downline network and identify growth opportunities.</p>
              </div>
              <div style={{ display: 'flex', gap: '10px' }}>
                <button className="nav-action-btn" onClick={() => setZoom(prev => Math.min(prev + 0.1, 1.5))}><ZoomIn size={18} /></button>
                <button className="nav-action-btn" onClick={() => setZoom(prev => Math.max(prev - 0.1, 0.5))}><ZoomOut size={18} /></button>
                <button className="nav-action-btn" onClick={() => setZoom(1)}><Maximize size={18} /></button>
              </div>
            </div>

            <div className="tree-container">
              <div className="tree" style={{ transform: `scale(${zoom})`, transformOrigin: 'top center', transition: '0.3s' }}>
                <TreeNode data={treeData} />
              </div>
            </div>

            <div className="card-premium" style={{ marginTop: '24px', padding: '20px' }}>
              <div style={{ display: 'flex', gap: '30px', justifyContent: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#22c55e' }}></div>
                  <span style={{ fontSize: '12px', fontWeight: 700 }}>ACTIVE USER</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ef4444' }}></div>
                  <span style={{ fontSize: '12px', fontWeight: 700 }}>INACTIVE USER</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{ width: '12px', height: '12px', borderRadius: '4px', border: '1px dashed var(--border)' }}></div>
                  <span style={{ fontSize: '12px', fontWeight: 700 }}>VACANT SPOT</span>
                </div>
              </div>
            </div>
          </motion.div>
        </main>
      </div>
    </div>
  );
};

export default MyTree;
