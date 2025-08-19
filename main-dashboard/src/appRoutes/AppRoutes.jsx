import { Routes, Route } from "react-router-dom";
import DashboardLayout from "../layout/DashboardLayout";

import Dashboard from "../pages/Dashboard";
import ManageAgents from "../pages/ManageAgents";
import CreditTransactions from "../pages/CreditTransactions";
import BundlesManagement from "../pages/BundlesManagement";
import HelpDesk from "../pages/HelpDesk";
import Settings from "../pages/Settings";

const AppRoutes = () => {
  return (
     <Routes>
      <Route path="/" element={<DashboardLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="manage-agents" element={<ManageAgents />} />
        <Route path="credit-transactions" element={<CreditTransactions />} />
        <Route path="bundles-management" element={<BundlesManagement />} />
        <Route path="help-desk" element={<HelpDesk />} />
        <Route path="settings" element={<Settings />} />
      </Route>
    </Routes>
  )
}

export default AppRoutes