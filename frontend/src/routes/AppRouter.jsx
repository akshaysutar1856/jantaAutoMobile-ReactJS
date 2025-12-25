import React from "react";
import {
  BrowserRouter,
  Route,
  Routes,
  Navigate,
  Outlet,
} from "react-router-dom";
import Dashboard from "../Pages/Dashboard";
import Sidebar from "../Components/Sidebar";
import Navbar from "../Components/Navbar";
import Inventory from "../Pages/Inventory";
import Sales from "../Pages/Sales";
import Billing from "../Pages/Billing";
import Customers from "../Pages/Customers";
import Vendor from "../Pages/Vendor";
import Settings from "../Pages/Serttings";
import Profile from "../Pages/Profile";
import Notifications from "../Pages/Notifications";
import Register from "../Pages/Register";
import Login from "../Pages/Login";
import Categories from "../Pages/Categories";

const PrivateLayout = () => {
  const token = localStorage.getItem("token");
  return token ? (
    <div className="flex h-screen bg-slate-50 dark:bg-slate-900 transition-colors duration-200">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar />
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-slate-50 dark:bg-slate-900 transition-colors duration-200">
          <Outlet />
        </main>
      </div>
    </div>
  ) : (
    <Navigate to="/login" />
  );
};

const AppRouter = () => {
  // Initialize theme globally on app mount to prevent flash of wrong theme
  React.useEffect(() => {
    const storedTheme = localStorage.getItem("theme");
    const systemPrefersDark =
      window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches;
    if (
      storedTheme === "dark" ||
      ((!storedTheme || storedTheme === "undefined") && systemPrefersDark)
    ) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected Routes */}
        <Route element={<PrivateLayout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/inventory" element={<Inventory />} />
          <Route path="/customers" element={<Customers />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/notifications" element={<Notifications />} />

          <Route path="/sales" element={<Sales />} />
          <Route path="/vendors" element={<Vendor />} />
          <Route path="/categories" element={<Categories />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/billing" element={<Billing />} />
        </Route>

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRouter;
