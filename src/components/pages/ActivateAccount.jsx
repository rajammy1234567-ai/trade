import React from 'react'
import DashSidebar from "./DashSidebar";
import DashNavbar from "./DashNavbar";
import { useState } from "react";
import "./activeaccount.css";
const ActivateAccount = () => {
  

 const [openSidebar, setOpenSidebar] = useState(false);
   const [form, setForm] = useState({
    balance: "0",
    userId: "",
    packageType: "",
    amount: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Activate ID Form:", form);
  };
  return (
    <>
               <DashNavbar
        toggleSidebar={() => setOpenSidebar(true)}
      />


    <div style={{ display: "flex" }}>

        <DashSidebar
          openSidebar={openSidebar}
          setOpenSidebar={setOpenSidebar}
        />

      <button className="add-fund-btn">+ Add Fund</button>

      <div className="card-container">
        <div className="card-header">
          <h2>Activate ID</h2>
        </div>

        <form onSubmit={handleSubmit} className="form-container">
          <label>Activation Balance:</label>
          <input
            type="text"
            name="balance"
            value={form.balance}
            onChange={handleChange}
          />

          <label>User ID:</label>
          <input
            type="text"
            name="userId"
            value={form.userId}
            onChange={handleChange}
          />

          <label>Package Type: *</label>
          <select
            name="packageType"
            value={form.packageType}
            onChange={handleChange}
            required
          >
            <option value="">Select One</option>
            <option value="basic">Basic</option>
            <option value="standard">Standard</option>
            <option value="premium">Premium</option>
          </select>

          <label>Amount (Min. 100 Or Multiples of 100): *</label>
          <input
            type="number"
            name="amount"
            value={form.amount}
            onChange={handleChange}
            min="100"
            step="100"
            required
          />

          <button type="submit" className="submit-btn">
            Submit
          </button>
        </form>
      </div>
    </div>



      
    </>
  )
}


export default ActivateAccount;


