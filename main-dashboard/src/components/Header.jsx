import { useLocation } from "react-router-dom";

export default function Header() {
  const { pathname } = useLocation();

  // map route path -> header title
  const titles = {
    "/": "Dashboard",
    "/manage-agents": "Manage Agents",
    "/credit-transactions": "Credit Transactions",
    "/bundles-management": "Bundles Management",
    "/help-desk": "Help Desk",
    "/settings": "Settings",
  };

  return (
    <header className="h-16 flex items-center justify-between px-6">
      {/* Left side: dynamic title */}
      <h1 className="text-xl font-bold">{titles[pathname] || "Page"}</h1>

      {/* Right side: static actions/icons */}
      <div className="flex items-center space-x-4">
        <button className="p-2 rounded hover:bg-gray-100">🔔</button>
        <button className="p-2 rounded hover:bg-gray-100">⚙️</button>
        <img
          src="https://via.placeholder.com/32"
          alt="profile"
          className="w-8 h-8 rounded-full"
        />
      </div>
    </header>
  );
}
