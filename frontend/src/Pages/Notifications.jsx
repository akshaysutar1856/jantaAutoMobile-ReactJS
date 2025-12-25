import React, { useState, useEffect } from "react";
import {
  FiLayout,
  FiUsers,
  FiPackage,
  FiShoppingCart,
  FiShoppingBag,
  FiPercent,
  FiFileText,
  FiBarChart2,
  FiSettings,
  FiBell,
  FiCheck,
  FiAlertCircle,
  FiInfo,
  FiClock,
  FiTrash2,
} from "react-icons/fi";
import { FaLandmark } from "react-icons/fa";

const SidebarItem = ({ icon: Icon, label, active = false }) => (
  <div
    className={`flex items-center space-x-3 px-4 py-3 cursor-pointer ${
      active
        ? "bg-white text-slate-800 border-l-4 border-blue-600"
        : "text-slate-300 hover:bg-slate-700 hover:text-white"
    }`}
  >
    <Icon size={18} />
    <span className="font-medium text-sm">{label}</span>
  </div>
);

const Notifications = () => {
  const [filter, setFilter] = useState("all");
  const [notifications, setNotifications] = useState([]);

  // Fetch notifications from MongoDB via Backend API
  useEffect(() => {
    fetch("http://localhost:5000/api/notifications")
      .then((res) => res.json())
      .then((data) => setNotifications(data))
      .catch((err) => console.error("Error fetching notifications:", err));
  }, []);

  const getIcon = (type) => {
    switch (type) {
      case "order":
        return <FiShoppingCart className="text-blue-500" size={20} />;
      case "alert":
        return <FiAlertCircle className="text-red-500" size={20} />;
      case "success":
        return <FiCheck className="text-green-500" size={20} />;
      case "info":
        return <FiInfo className="text-purple-500" size={20} />;
      default:
        return <FiBell className="text-slate-500" size={20} />;
    }
  };

  const filteredNotifications =
    filter === "all" ? notifications : notifications.filter((n) => !n.read);

  const markAsRead = async (id) => {
    // Optimistic update
    setNotifications(
      notifications.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
    // API call
    try {
      await fetch(`http://localhost:5000/api/notifications/${id}/read`, {
        method: "PUT",
      });
    } catch (err) {
      console.error("Error updating notification:", err);
    }
  };

  const deleteNotification = async (id) => {
    setNotifications(notifications.filter((n) => n.id !== id));
    try {
      await fetch(`http://localhost:5000/api/notifications/${id}`, {
        method: "DELETE",
      });
    } catch (err) {
      console.error("Error deleting notification:", err);
    }
  };

  const markAllRead = async () => {
    setNotifications(notifications.map((n) => ({ ...n, read: true })));
    try {
      await fetch(`http://localhost:5000/api/notifications/read-all`, {
        method: "PUT",
      });
    } catch (err) {
      console.error("Error updating notifications:", err);
    }
  };

  return (
    <div className="flex h-screen w-full bg-slate-100 font-sans">
      {/* Sidebar */}

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <div className="flex-1 overflow-y-auto p-4 md:p-8">
          <div className="max-w-4xl mx-auto">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h1 className="text-2xl font-bold text-slate-800">
                  Notifications
                </h1>
                <p className="text-slate-500 text-sm mt-1">
                  You have {notifications.filter((n) => !n.read).length} unread
                  messages
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={markAllRead}
                  className="px-4 py-2 bg-white border border-slate-200 text-slate-600 text-sm font-medium rounded-lg hover:bg-slate-50 transition-colors"
                >
                  Mark all as read
                </button>
              </div>
            </div>

            {/* Filters */}
            <div className="flex space-x-4 mb-6 border-b border-slate-200">
              <button
                onClick={() => setFilter("all")}
                className={`pb-2 text-sm font-medium transition-colors ${
                  filter === "all"
                    ? "text-blue-600 border-b-2 border-blue-600"
                    : "text-slate-500 hover:text-slate-700"
                }`}
              >
                All Notifications
              </button>
              <button
                onClick={() => setFilter("unread")}
                className={`pb-2 text-sm font-medium transition-colors ${
                  filter === "unread"
                    ? "text-blue-600 border-b-2 border-blue-600"
                    : "text-slate-500 hover:text-slate-700"
                }`}
              >
                Unread
              </button>
            </div>

            {/* Notifications List */}
            <div className="space-y-3">
              {filteredNotifications.length === 0 ? (
                <div className="text-center py-12 text-slate-500">
                  <FiBell className="mx-auto h-12 w-12 text-slate-300 mb-3" />
                  <p>No notifications found</p>
                </div>
              ) : (
                filteredNotifications.map((notification) => (
                  <div
                    key={notification.id}
                    className={`flex items-start p-4 rounded-lg border transition-all ${
                      notification.read
                        ? "bg-white border-slate-200"
                        : "bg-blue-50 border-blue-100"
                    }`}
                  >
                    <div className="flex-shrink-0 mt-1">
                      <div className="h-10 w-10 rounded-full bg-white border border-slate-100 flex items-center justify-center shadow-sm">
                        {getIcon(notification.type)}
                      </div>
                    </div>
                    <div className="ml-4 flex-1">
                      <div className="flex justify-between items-start">
                        <h3
                          className={`text-sm font-semibold ${
                            notification.read
                              ? "text-slate-800"
                              : "text-slate-900"
                          }`}
                        >
                          {notification.title}
                        </h3>
                        <span className="text-xs text-slate-400 flex items-center gap-1">
                          <FiClock size={12} /> {notification.time}
                        </span>
                      </div>
                      <p className="text-sm text-slate-600 mt-1">
                        {notification.message}
                      </p>
                      <div className="mt-2 flex gap-3">
                        {!notification.read && (
                          <button
                            onClick={() => markAsRead(notification.id)}
                            className="text-xs text-blue-600 hover:text-blue-800 font-medium"
                          >
                            Mark as read
                          </button>
                        )}
                        <button
                          onClick={() => deleteNotification(notification.id)}
                          className="text-xs text-red-500 hover:text-red-700 font-medium flex items-center gap-1"
                        >
                          <FiTrash2 size={12} /> Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Notifications;
