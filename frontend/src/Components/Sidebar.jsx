import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  FiHome,
  FiBox,
  FiUsers,
  FiSettings,
  FiLogOut,
  FiTrendingUp,
  FiTruck,
  FiGrid,
  FiCreditCard,
  FiBell,
  FiUser,
  FiMoon,
  FiSun,
} from "react-icons/fi";

const Sidebar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const [theme, setTheme] = React.useState(() => {
    const storedTheme = localStorage.getItem("theme");
    if (storedTheme === "dark" || storedTheme === "light") return storedTheme;
    return window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  });

  React.useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    localStorage.setItem("theme", theme);
  }, [theme]);

  if (!token) return null;

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  // Toggle between light and dark mode
  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  const menuItems = [
    {
      name: "Dashboard",
      path: "/",
      icon: FiHome,
      roles: ["*"],
    },
    {
      name: "Inventory",
      path: "/inventory",
      icon: FiBox,
      roles: ["*"],
    },
    {
      name: "Sales",
      path: "/sales",
      icon: FiTrendingUp,
      roles: ["manager", "admin"],
    },
    {
      name: "Customers",
      path: "/customers",
      icon: FiUsers,
      roles: ["*"],
    },
    {
      name: "Vendors",
      path: "/vendors",
      icon: FiTruck,
      roles: ["manager", "admin"],
    },
    {
      name: "Categories",
      path: "/categories",
      icon: FiGrid,
      roles: ["manager", "admin"],
    },
    { name: "Billing", path: "/billing", icon: FiCreditCard, roles: ["admin"] },
    { name: "Settings", path: "/settings", icon: FiSettings, roles: ["admin"] },
    {
      name: "Notifications",
      path: "/notifications",
      icon: FiBell,
      roles: ["*"],
    },
    { name: "Profile", path: "/profile", icon: FiUser, roles: ["*"] },
  ];

  return (
    <div className="w-64 bg-white dark:bg-slate-800 border-r border-slate-200 dark:border-slate-700 flex flex-col h-full transition-colors duration-200">
      <div className="h-16 flex items-center px-6 border-b border-slate-200 dark:border-slate-700">
        <span className="text-xl font-bold text-blue-600 dark:text-blue-400">
          BikeParts
        </span>
      </div>
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.name}
              to={item.path}
              className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                isActive
                  ? "bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400"
                  : "text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700 hover:text-slate-900 dark:hover:text-slate-200"
              }`}
            >
              <item.icon size={20} />
              <span className="font-medium">{item.name}</span>
            </Link>
          );
        })}
      </nav>
      <div className="p-4 border-t border-slate-200 dark:border-slate-700 space-y-2">
        <button
          onClick={toggleTheme}
          className="flex items-center space-x-3 px-4 py-3 w-full text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700 rounded-lg transition-colors"
        >
          {theme === "light" ? <FiMoon size={20} /> : <FiSun size={20} />}
          <span className="font-medium">
            {theme === "light" ? "Dark Mode" : "Light Mode"}
          </span>
        </button>
        <button
          onClick={handleLogout}
          className="flex items-center space-x-3 px-4 py-3 w-full text-slate-600 dark:text-slate-400 hover:bg-red-50 dark:hover:bg-red-900/20 hover:text-red-600 dark:hover:text-red-400 rounded-lg transition-colors"
        >
          <FiLogOut size={20} />
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
