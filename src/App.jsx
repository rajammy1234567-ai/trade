// src/App.jsx

import React from "react";

import {
  Routes,
  Route,
  useLocation
} from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { Toaster } from 'react-hot-toast';
import { HelmetProvider } from 'react-helmet-async';
import ProtectedRoute from "./components/ProtectedRoute";
/* COMPONENTS */

import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import FaqSection from "./components/FaqSection";
import FooterSection from "./components/FooterSection";
import LoginSection from "./components/LoginSection";
import DashboardLayout from "./components/pages/DashboardLayout";
import DashProfile from "./components/pages/DashProfile";
import ActivateAccount from "./components/pages/ActivateAccount";
import AddFundsPage from "./components/pages/AddFundsPage";
import TeamPackageHistory from "./components/pages/network/TeamPackageHistory";
import DirectTeam from "./components/pages/network/DirectTeam";
import MyTeam from "./components/pages/network/MyTeam";
import MyTree from "./components/pages/network/MyTree";
import Deposit from "./components/pages/transactions/Deposit";
import DepositReport from "./components/pages/transactions/DepositReport";
import TransactionStatement from "./components/pages/transactions/TransactionStatement";
import Withdrawl from "./components/pages/transactions/Withdrawl";
import WithdrawlReport from "./components/pages/transactions/WithdrawlReport";
import RewardsIncome from "./components/pages/reports/RewardsIncome";
import Insentive from "./components/pages/reports/Insentive";
import ReferalIncome from "./components/pages/reports/ReferalIncome";
import LevelIncome from "./components/pages/reports/LevelIncome";
import GenerateTicket from "./components/pages/support/GenerateTicket";
import TicketStatus from "./components/pages/support/TicketStatus";
import CashbackIncome from "./components/pages/reports/CashbackIncome";
import KycVerification from "./components/pages/KycVerification";
import AdminPortal from "./components/pages/AdminPortal";

function App() {

  const location = useLocation();

  // NAVBAR HIDE ON DASHBOARD
  const dashboardRoutes = ["/dashboard", "/dash-profile", "/add-funds", "/activate-account", "/team-package-history", "/my-direct-team", "/my-team", "/my-tree", "/deposit", "/deposit-report", "/transaction-statement", "/withdrawl", "/withdrawl-report", "/referal-income", "/cashback-income", "/level-income", "/rewards-income", "/insentive", "/generate-ticket", "/ticket-status", "/kyc", "/admin-portal"];
  const hideNavbar = dashboardRoutes.includes(location.pathname);

  return (
    <HelmetProvider>
      <AuthProvider>
        <Toaster position="top-right" />
        
        {/* SHOW NAVBAR */}
        {!hideNavbar && <Navbar />}

        {/* ROUTES */}
        <Routes>
          {/* PUBLIC ROUTES */}
          <Route path="/" element={<HeroSection />} />
          <Route path="/about" element={<AboutSection />} />
          <Route path="/faq" element={<FaqSection />} />
          <Route path="/contact" element={<FooterSection />} />
          <Route path="/login" element={<LoginSection />} />
          <Route path="/signup" element={<LoginSection />} />

          {/* PROTECTED ROUTES */}
          <Route path="/dashboard" element={<ProtectedRoute><DashboardLayout /></ProtectedRoute>} />
          <Route path="/dash-profile" element={<ProtectedRoute><DashProfile /></ProtectedRoute>} />
          <Route path="/activate-account" element={<ProtectedRoute><ActivateAccount /></ProtectedRoute>} />
          <Route path="/add-funds" element={<ProtectedRoute><AddFundsPage /></ProtectedRoute>} />
          <Route path="/team-package-history" element={<ProtectedRoute><TeamPackageHistory /></ProtectedRoute>} />
          <Route path="/my-direct-team" element={<ProtectedRoute><DirectTeam /></ProtectedRoute>} />
          <Route path="/my-team" element={<ProtectedRoute><MyTeam /></ProtectedRoute>} />
          <Route path="/my-tree" element={<ProtectedRoute><MyTree/></ProtectedRoute>} />
          <Route path="/deposit" element={<ProtectedRoute><Deposit/></ProtectedRoute>} />
          <Route path="/deposit-report" element={<ProtectedRoute><DepositReport/></ProtectedRoute>} />
          <Route path="/transaction-statement" element={<ProtectedRoute><TransactionStatement/></ProtectedRoute>} />
          <Route path="/withdrawl" element={<ProtectedRoute><Withdrawl/></ProtectedRoute>} />
          <Route path="/withdrawl-report" element={<ProtectedRoute><WithdrawlReport /></ProtectedRoute>} />
          <Route path="/referal-income" element={<ProtectedRoute><ReferalIncome/></ProtectedRoute>} />
          <Route path="/cashback-income" element={<ProtectedRoute><CashbackIncome/></ProtectedRoute>} />
          <Route path="/level-income" element={<ProtectedRoute><LevelIncome/></ProtectedRoute>} />
          <Route path="/rewards-income" element={<ProtectedRoute><RewardsIncome/></ProtectedRoute>} />
          <Route path="/insentive" element={<ProtectedRoute><Insentive/></ProtectedRoute>} />
          <Route path="/generate-ticket" element={<ProtectedRoute><GenerateTicket/></ProtectedRoute>} />
          <Route path="/ticket-status" element={<ProtectedRoute><TicketStatus/></ProtectedRoute>} />
          <Route path="/kyc" element={<ProtectedRoute><KycVerification /></ProtectedRoute>} />
          <Route path="/admin-portal" element={<ProtectedRoute><AdminPortal /></ProtectedRoute>} />
        </Routes>
      </AuthProvider>
    </HelmetProvider>
  );
}

export default App;