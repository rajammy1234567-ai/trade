// src/App.jsx

import React from "react";

import {
  Routes,
  Route,
  useLocation
} from "react-router-dom";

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

function App() {

  const location = useLocation();

  // NAVBAR HIDE ON DASHBOARD

 const hideNavbar = ["/dashboard", "/dash-profile", "/activate-account", "/team-package-history" , "/my-direct-team" , "/my-team "] .includes(location.pathname);

  return (
    <>

      {/* SHOW NAVBAR */}

      {
        !hideNavbar && <Navbar />
      }

      {/* ROUTES */}

      <Routes>

        {/* HOME */}

        <Route
          path="/"
          element={<HeroSection />}
        />

        {/* ABOUT */}

        <Route
          path="/about"
          element={<AboutSection />}
        />

        {/* FAQ */}

        <Route
          path="/faq"
          element={<FaqSection />}
        />

        {/* CONTACT */}

        <Route
          path="/contact"
          element={<FooterSection />}
        />

        {/* LOGIN */}

        <Route
          path="/login"
          element={<LoginSection />}
        />

        {/* DASHBOARD */}

        <Route
          path="/dashboard"
          element={<DashboardLayout />}
        />



        <Route
          path="/dash-profile"
          element={<DashProfile />}
        />

        <Route
          path="/activate-account"
          element={<ActivateAccount />}
        />

       <Route
          path="/team-package-history"
          element={<TeamPackageHistory />}
        />
        

         <Route
          path="/my-direct-team"
          element={<DirectTeam />}
        />

         <Route
          path="/my-team"
          element={<MyTeam />}
        />

        <Route
          path="/my-tree"
          element={<MyTree/>}
        />


      <Route
          path="/deposit"
          element={<Deposit/>}
        />

         <Route
          path="/deposit-report"
          element={<DepositReport/>}
        />

         <Route
          path="/transaction-statement"
          element={<TransactionStatement/>}
        />

         <Route
          path="/withdrawl"
          element={<Withdrawl/>}
        />

         <Route
          path="/referal-income"
          element={<ReferalIncome/>}
        />

         <Route
          path="/cashback-income"
          element={<CashbackIncome/>}
        />

         <Route
          path="/level-income"
          element={<LevelIncome/>}
        />
         <Route
          path="/rewards-income"
          element={<RewardsIncome/>}
        />
         <Route
          path="/insentive"
          element={<Insentive/>}
        />
         <Route
          path="/generate-ticket"
          element={<GenerateTicket/>}
        />

         <Route
          path="/ticket-status"
          element={<TicketStatus/>}
        />
        
        

      </Routes>

    </>
  );
}

export default App;