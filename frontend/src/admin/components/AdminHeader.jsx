
import { useState } from "react";

import {
  Search,
  Bell,
  ChevronDown,
  User,
  Settings,
  LogOut,
  ShieldCheck,
  PanelLeft,
} from "lucide-react";

const AdminHeader = ({ onToggleSidebar }) => {
  const [showProfile, setShowProfile] = useState(false);

  return (
    <header className="sticky top-0 z-30 h-20 min-h-20 bg-white border-b border-gray-200 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">

      {/* Left Section */}
      <div className="flex items-center gap-4 flex-1 min-w-0">

        {/* Sidebar Toggle */}
        <button
          onClick={onToggleSidebar}
          className="p-2 rounded-lg hover:bg-gray-100 text-gray-600 transition shrink-0"
          aria-label="Toggle sidebar"
        >
          <PanelLeft size={21} />
        </button>

        {/* Search */}
        <div className="relative w-full max-w-96">
          <Search
            size={19}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            type="text"
            placeholder="Search anything..."
            className="w-full pl-11 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
          />
        </div>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-2 sm:gap-5 shrink-0">

        {/* Notifications */}
        <button
          className="relative p-2.5 rounded-xl text-gray-500 hover:bg-gray-100 transition"
          aria-label="Notifications"
        >
          <Bell size={21} />

          <span className="absolute top-2 right-2 w-2 h-2 bg-orange-600 rounded-full border-2 border-white" />
        </button>

        <div className="hidden sm:block h-9 w-px bg-gray-200" />

        {/* Profile */}
        <div className="relative">

          <button
            onClick={() => setShowProfile((prev) => !prev)}
            className="flex items-center gap-2 sm:gap-3 hover:bg-gray-50 p-2 rounded-xl transition"
          >
            <div className="w-10 h-10 rounded-full bg-orange-100 text-orange-700 flex items-center justify-center font-bold shrink-0">
              SA
            </div>

            <div className="hidden sm:block text-left">
              <p className="text-sm font-semibold text-gray-900">
                Super Admin
              </p>

              <p className="text-xs text-gray-400">
                Platform Owner
              </p>
            </div>

            <ChevronDown
              size={17}
              className="text-gray-400 hidden sm:block"
            />
          </button>

          {/* Dropdown */}
          {showProfile && (
            <div className="absolute right-0 top-14 w-56 bg-white border border-gray-200 rounded-xl shadow-lg p-2 z-50">

              <div className="px-3 py-2 border-b border-gray-100 mb-2">
                <p className="text-sm font-semibold text-gray-900">
                  Super Admin
                </p>

                <p className="text-xs text-gray-400">
                  admin@tandav.com
                </p>
              </div>

              <button className="flex items-center gap-3 w-full p-2.5 text-sm text-gray-600 hover:bg-gray-50 rounded-lg">
                <User size={17} />
                My Profile
              </button>

              <button className="flex items-center gap-3 w-full p-2.5 text-sm text-gray-600 hover:bg-gray-50 rounded-lg">
                <ShieldCheck size={17} />
                Security
              </button>

              <button className="flex items-center gap-3 w-full p-2.5 text-sm text-gray-600 hover:bg-gray-50 rounded-lg">
                <Settings size={17} />
                Settings
              </button>

              <div className="border-t border-gray-100 mt-2 pt-2">
                <button className="flex items-center gap-3 w-full p-2.5 text-sm text-red-500 hover:bg-red-50 rounded-lg">
                  <LogOut size={17} />
                  Logout
                </button>
              </div>

            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default AdminHeader;
