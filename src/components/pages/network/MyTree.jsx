// src/components/pages/network/MyTree.jsx

import React, { useState, useEffect, memo } from 'react';
import { motion } from "framer-motion";
import DashNavbar from "../DashNavbar";
import DashSidebar from "../DashSidebar";
import { User, ZoomIn, ZoomOut, Maximize, RefreshCw } from "lucide-react";
import api from '../../../services/api';
import { toast } from "react-hot-toast";
import "./mytree.css";
import "../dashboard.css";

const TreeNode = memo(({ data }) => {
  return (
    <div className="tree-node">
      <div className={`node-content ${data.empty ? 'empty' : ''}`}>
        <div className="node-avatar">
          {data.empty ? '?' : data.name?.charAt(0)?.toUpperCase() || '?'}
        </div>
        
        <div className="node-id">
          {data.empty ? 'Available' : (data.referralCode || data._id?.slice(-8)?.toUpperCase())}
        </div>
        
        <div className="node-name">
          {data.name || 'Empty Spot'}
        </div>
        
        {!data.empty && (
          <div 
            className="node-status"
            style={{ 
              color: data.status === 'Active' ? '#22c55e' : '#ef4444' 
            }}
          >
            {data.status}
          </div>
        )}
      </div>

      {data.children && data.children.length > 0 && (
        <div className="children">
          {data.children.map((child, idx) => (
            <TreeNode 
              key={child._id || idx} 
              data={child} 
            />
          ))}
        </div>
      )}
    </div>
  );
});

const MyTree = () => {
  const [openSidebar, setOpenSidebar] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [treeData, setTreeData] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchTreeData = async () => {
    try {
      setLoading(true);
      const { data } = await api.get('/users/team/tree');
      setTreeData(data.data);
    } catch (err) {
      toast.error("Failed to load team tree");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTreeData();
  }, []);

  return (
    <div className="premium-layout">
      <DashSidebar openSidebar={openSidebar} setOpenSidebar={setOpenSidebar} />
      
      <div className="premium-content-wrapper">
        <DashNavbar toggleSidebar={() => setOpenSidebar(true)} />
        
        <main className="premium-main-content">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
              <div>
                <h1 style={{ fontSize: '28px', fontWeight: 900 }}>Genealogy Tree</h1>
                <p style={{ color: 'var(--text-muted)' }}>
                  Visualize your downline network and identify growth opportunities.
                </p>
              </div>

              <div style={{ display: 'flex', gap: '10px' }}>
                <button 
                  className="nav-action-btn" 
                  onClick={fetchTreeData}
                  title="Refresh Tree"
                >
                  <RefreshCw size={18} />
                </button>
                <button 
                  className="nav-action-btn" 
                  onClick={() => setZoom(prev => Math.min(prev + 0.1, 1.5))}
                  title="Zoom In"
                >
                  <ZoomIn size={18} />
                </button>
                <button 
                  className="nav-action-btn" 
                  onClick={() => setZoom(prev => Math.max(prev - 0.1, 0.5))}
                  title="Zoom Out"
                >
                  <ZoomOut size={18} />
                </button>
                <button 
                  className="nav-action-btn" 
                  onClick={() => setZoom(1)}
                  title="Reset Zoom"
                >
                  <Maximize size={18} />
                </button>
              </div>
            </div>

            {/* Tree Content */}
            {loading ? (
              <div style={{ textAlign: 'center', padding: '80px 20px', color: 'var(--text-muted)' }}>
                Loading tree...
              </div>
            ) : treeData ? (
              <div className="tree-container">
                <div 
                  className="tree" 
                  style={{ 
                    transform: `scale(${zoom})`, 
                    transformOrigin: 'top center',
                    transition: 'transform 0.3s ease'
                  }}
                >
                  <TreeNode data={treeData} />
                </div>
              </div>
            ) : (
              <div style={{ textAlign: 'center', padding: '80px 20px', color: 'var(--text-muted)' }}>
                No tree data available
              </div>
            )}

            {/* Legend */}
            <div className="card-premium" style={{ marginTop: '32px', padding: '20px' }}>
              <div style={{ display: 'flex', gap: '30px', justifyContent: 'center', flexWrap: 'wrap' }}>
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