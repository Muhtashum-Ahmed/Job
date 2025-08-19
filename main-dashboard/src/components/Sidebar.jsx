import { NavLink } from "react-router-dom";

export default function Sidebar() {
  const links = [
    { name: "Dashboard", path: "/" },
    { name: "Manage Agents", path: "/manage-agents" },
    { name: "Credit Transactions", path: "/credit-transactions" },
    { name: "Bundles Management", path: "/bundles-management" },
    { name: "Help Desk", path: "/help-desk" },
    { name: "Settings", path: "/settings" },
  ];

  return (
    <div className="flex flex-col h-full pt-[22px] pb-[26px] px-4">
      {/* Logo */}
      <div className="p-4 text-2xl font-bold  mb-[25.29px]">
        MyLogo
      </div>

      {/* Links at bottom */}
      <div className="flex-1 flex flex-col  pb-6">
        <nav className="space-y-2">
          {links.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              end
              className={({ isActive }) =>
                `block px-4 py-2 text-sm font-medium rounded-3xl ${
                  isActive
                    ? "bg-gray-700 text-white"
                    : "text-gray-300 hover:bg-gray-800 hover:text-white"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </nav>
      </div>
    </div>
  );
}
