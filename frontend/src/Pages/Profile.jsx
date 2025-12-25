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
  FiMail,
  FiPhone,
  FiMapPin,
  FiCalendar,
  FiBriefcase,
  FiEdit,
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

const Profile = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetch("http://localhost:5000/api/profile")
      .then((res) => res.json())
      .then((data) => setUser(data))
      .catch((err) => console.error("Error fetching profile:", err));
  }, []);

  if (!user) return <div className="p-8 text-center">Loading Profile...</div>;

  return (
    <div className="flex h-screen w-full bg-slate-100 font-sans">
      {/* Sidebar */}

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <div className="flex-1 overflow-y-auto bg-slate-100">
          {/* Cover Image & Header */}
          <div className="h-48 bg-gradient-to-r  to-indigo-700 w-full relative">
            {/* Optional: Add a pattern or image here */}
          </div>

          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 pb-8">
            {/* Profile Card */}
            <div className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden">
              <div className="p-6 sm:p-8 flex flex-col sm:flex-row items-center sm:items-end gap-6">
                <div className="relative">
                  <div className="h-32 w-32 rounded-full ring-4 ring-white bg-slate-200 flex items-center justify-center text-slate-400 text-4xl font-bold shadow-md">
                    JD
                  </div>
                  <div className="absolute bottom-2 right-2 bg-green-500 h-4 w-4 rounded-full border-2 border-white"></div>
                </div>

                <div className="flex-1 text-center sm:text-left mb-2">
                  <h1 className="text-3xl font-bold text-slate-900">
                    {user.name}
                  </h1>
                  <p className="text-lg text-slate-600 font-medium">
                    {user.role}
                  </p>
                  <div className="flex flex-wrap justify-center sm:justify-start gap-4 mt-3 text-sm text-slate-500">
                    <div className="flex items-center gap-1">
                      <FiMapPin /> {user.location}
                    </div>
                    <div className="flex items-center gap-1">
                      <FiBriefcase /> {user.department}
                    </div>
                    <div className="flex items-center gap-1">
                      <FiCalendar /> Joined {user.joinDate}
                    </div>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button className="px-4 py-2 bg-white border border-slate-300 rounded-lg text-slate-700 font-medium hover:bg-slate-50 transition-colors flex items-center gap-2">
                    <FiMail /> Message
                  </button>
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center gap-2">
                    <FiEdit /> Edit Profile
                  </button>
                </div>
              </div>

              <hr className="border-slate-200" />

              <div className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Left Column: About & Contact */}
                <div className="md:col-span-2 space-y-8">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 mb-3">
                      About
                    </h3>
                    <p className="text-slate-600 leading-relaxed">{user.bio}</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="p-4 bg-slate-50 rounded-lg border border-slate-100">
                      <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">
                        Email Address
                      </div>
                      <div className="flex items-center gap-2 text-slate-700 font-medium">
                        <FiMail className="text-blue-500" /> {user.email}
                      </div>
                    </div>
                    <div className="p-4 bg-slate-50 rounded-lg border border-slate-100">
                      <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">
                        Phone Number
                      </div>
                      <div className="flex items-center gap-2 text-slate-700 font-medium">
                        <FiPhone className="text-blue-500" /> {user.phone}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Column: Stats or Additional Info */}
                <div className="space-y-6">
                  <h3 className="text-lg font-bold text-slate-900">
                    Performance
                  </h3>

                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-slate-600">Sales Target</span>
                        <span className="text-slate-900 font-bold">85%</span>
                      </div>
                      <div className="w-full bg-slate-200 rounded-full h-2">
                        <div
                          className="bg-blue-600 h-2 rounded-full"
                          style={{ width: "85%" }}
                        ></div>
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-slate-600">
                          Customer Satisfaction
                        </span>
                        <span className="text-slate-900 font-bold">92%</span>
                      </div>
                      <div className="w-full bg-slate-200 rounded-full h-2">
                        <div
                          className="bg-green-500 h-2 rounded-full"
                          style={{ width: "92%" }}
                        ></div>
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-slate-600">Attendance</span>
                        <span className="text-slate-900 font-bold">100%</span>
                      </div>
                      <div className="w-full bg-slate-200 rounded-full h-2">
                        <div
                          className="bg-purple-500 h-2 rounded-full"
                          style={{ width: "100%" }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
