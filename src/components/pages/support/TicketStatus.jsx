import React, { useState } from "react";
import DashSidebar from "../DashSidebar";
import DashNavbar from "../DashNavbar";

const TicketStatus = () => {
  const [openSidebar, setOpenSidebar] = useState(false);

  return (
    <>
      <DashNavbar toggleSidebar={() => setOpenSidebar(true)} />

      <div style={{ display: "flex", minHeight: "100vh", background: "#020817" }}>
        <DashSidebar
          openSidebar={openSidebar}
          setOpenSidebar={setOpenSidebar}
        />

        <div style={{ padding: "100px 50px", color: "white", flex: 1 }}>
          general ticket status
        </div>
      </div>
    </>
  );
};

export default TicketStatus;