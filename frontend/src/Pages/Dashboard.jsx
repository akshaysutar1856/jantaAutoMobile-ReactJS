import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const Dashboard = () => {
  const [stats, setStats] = useState([
    { label: "Total Revenue", value: "₹0.00", change: "N/A", isPositive: true },
    { label: "Total Orders", value: "0", change: "N/A", isPositive: true },
    { label: "Low Stock Items", value: "0", change: "N/A", isPositive: false },
    { label: "Pending Requests", value: "0", change: "N/A", isPositive: false },
    { label: "Total Products", value: "0", change: "N/A", isPositive: true },
  ]);
  const [recentOrders, setRecentOrders] = useState([]);
  const [lowStockItems, setLowStockItems] = useState([]);

  useEffect(() => {
    // Fetch Inventory Data
    fetch("http://localhost:5000/api/inventory")
      .then((res) => res.json())
      .then((data) => {
        const lowStock = data.filter((item) => item.quantity < 10);
        setLowStockItems(lowStock);

        setStats((prevStats) => {
          const newStats = [...prevStats];
          newStats[2].value = lowStock.length.toString();
          newStats[4].value = data.length.toString();
          return newStats;
        });
      })
      .catch((err) => console.log(err));

    // Fetch Sales Data (Invoices)
    fetch("http://localhost:5000/api/invoices")
      .then((res) => res.json())
      .then((data) => {
        setRecentOrders(data.slice(0, 5));

        // Calculate Stats
        const totalRevenue = data.reduce(
          (sum, invoice) => sum + (invoice.grandTotal || 0),
          0
        );
        const totalOrders = data.length;
        const pendingRequests = 0; // Invoices are considered completed sales

        setStats((prevStats) => {
          const newStats = [...prevStats];
          newStats[0].value = `₹${totalRevenue.toFixed(2)}`;
          newStats[1].value = totalOrders.toString();
          newStats[3].value = pendingRequests.toString();
          return newStats;
        });
      })
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="flex-1 bg-gray-50 h-full overflow-y-auto">
      <div className="p-8">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">
          Dashboard Overview
        </h1>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-lg shadow-sm border border-gray-200"
            >
              <p className="text-sm font-medium text-gray-500">{stat.label}</p>
              <div className="flex items-baseline mt-2">
                <p className="text-2xl font-semibold text-gray-900">
                  {stat.value}
                </p>
                <span
                  className={`ml-2 text-sm font-medium ${
                    stat.isPositive ? "text-green-600" : "text-red-600"
                  }`}
                >
                  {stat.change}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Recent Orders */}
          <div className="lg:col-span-2 bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-lg font-medium text-gray-900">
                Recent Orders
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-gray-600">
                <thead className="bg-gray-50 text-gray-900 font-medium sticky top-0">
                  <tr>
                    <th className="px-6 py-3">Order ID</th>
                    <th className="px-6 py-3">Customer</th>
                    <th className="px-6 py-3">Product</th>
                    <th className="px-6 py-3">Amount</th>
                    <th className="px-6 py-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {recentOrders.map((order) => (
                    <tr key={order._id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 font-medium text-gray-900">
                        {order.invoiceNo}
                      </td>
                      <td className="px-6 py-4">{order.customerName}</td>
                      <td className="px-6 py-4">
                        {order.items && order.items.length > 0
                          ? order.items.map((i) => i.name).join(", ")
                          : "-"}
                      </td>
                      <td className="px-6 py-4">
                        ₹{order.grandTotal?.toFixed(2)}
                      </td>
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                          Paid
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="px-6 py-4 border-t border-gray-200">
              <button className="text-sm font-medium text-indigo-600 hover:text-indigo-500">
                View all orders &rarr;
              </button>
            </div>
          </div>

          {/* Low Stock Alert */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-lg font-medium text-gray-900">
                Low Stock Alerts
              </h2>
            </div>
            <div className="p-6">
              <ul className="space-y-4">
                {lowStockItems.length === 0 ? (
                  <p className="text-sm text-gray-500">No low stock items.</p>
                ) : (
                  lowStockItems.map((item) => (
                    <li
                      key={item._id}
                      className="flex items-center justify-between"
                    >
                      <div className="flex items-center">
                        <div className="h-2 w-2 bg-red-500 rounded-full mr-3"></div>
                        <span className="text-sm text-gray-600">
                          {item.name}
                        </span>
                      </div>
                      <span className="text-sm font-medium text-red-600">
                        {item.quantity} left
                      </span>
                    </li>
                  ))
                )}
              </ul>
              <Link
                to="/inventory"
                className="mt-6 block w-full text-center px-4 py-2 bg-indigo-50 text-indigo-600 text-sm font-medium rounded-md hover:bg-indigo-100 transition-colors"
              >
                Check Inventory
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
