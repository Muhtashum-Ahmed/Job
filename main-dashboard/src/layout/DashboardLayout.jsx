import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";

const DashboardLayout = () => {
  return (
    <div className="flex h-screen">
      {/* Sidebar (fixed left) */}
      <div className="w-64 bg-gray-900 text-white fixed h-full">
        <Sidebar />
      </div>

        {/* Right Side (scrollable content with dynamic header) */}
        <div className="flex-1 ml-64 flex flex-col">
          {/* Dynamic Header */}
          <Header />

          {/* Page Content */}
          <div className="flex-1 overflow-y-auto p-6 bg-gray-100">
            <Outlet />
          </div>
        </div>
    </div>
  );
};

export default DashboardLayout;
