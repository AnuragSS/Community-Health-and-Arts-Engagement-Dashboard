import React from "react";
import { FiBell, FiLogOut, FiMenu } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const Header = ({ toggleSidebar }) => {
  const navigate = useNavigate();

  // ✅ Logout Handler with toast
  const handleLogout = () => {
    localStorage.removeItem("VITE_API_TOKEN");
    toast.success("You’ve been logged out successfully!");
    navigate("/login");
  };

  return (
    <header
      className="fixed top-0 left-0 right-0 h-16 px-5 md:px-10 flex items-center justify-between
                 border-b border-white/10 backdrop-blur-lg 
                 bg-gradient-to-r from-[#0a051a]/90 to-[#1a1040]/90 
                 shadow-md z-50"
    >
      {/* ✅ Left Section: Sidebar Toggle + Title */}
      <div className="flex items-center space-x-3">
        {/* Mobile toggle for sidebar */}
        <button
          onClick={toggleSidebar}
          className="md:hidden p-2 rounded-md bg-white/10 hover:bg-white/20 
                     border border-white/10 text-white transition"
          title="Toggle Menu"
        >
          <FiMenu size={20} />
        </button>

        {/* Title with glow gradient for readability */}
        <h1
          className="text-base sm:text-lg md:text-xl font-semibold 
                     bg-gradient-to-r from-pink-400 via-purple-400 to-indigo-400 
                     bg-clip-text text-transparent 
                     drop-shadow-[0_0_6px_rgba(255,255,255,0.25)] select-none"
        >
          Community Health & Arts Engagement
        </h1>
      </div>

      {/* ✅ Right Section: Notification + Logout */}
      <div className="flex items-center space-x-4">
        {/* Notifications */}
        <button
          className="p-2 rounded-full hover:bg-white/10 transition"
          title="Notifications"
        >
          <FiBell className="text-gray-300 hover:text-white" size={20} />
        </button>

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="p-2 rounded-full bg-red-500/10 hover:bg-red-500/30 
                     text-red-300 hover:text-white transition"
          title="Logout"
        >
          <FiLogOut size={20} />
        </button>
      </div>
    </header>
  );
};

export default Header;