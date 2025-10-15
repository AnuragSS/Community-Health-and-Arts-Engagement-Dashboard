import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiHome,
  FiActivity,
  FiUsers,
  FiBarChart2,
  FiSettings,
  FiX,
} from "react-icons/fi";

const Sidebar = ({ isOpen, setIsOpen }) => {
  const menuItems = [
    { name: "Dashboard", icon: <FiHome /> },
    { name: "Activities", icon: <FiActivity /> },
    { name: "Participants", icon: <FiUsers /> },
    { name: "Reports", icon: <FiBarChart2 /> },
    { name: "Settings", icon: <FiSettings /> },
  ];

  return (
    <>
      {/* 🌑 Overlay for mobile (click to close) */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[45] md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* 🎨 Sidebar Container */}
      <AnimatePresence>
        {isOpen && (
          <motion.aside
            key="sidebar"
            initial={{ x: -260, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -260, opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="fixed left-0 top-0 h-full w-60 z-[50] 
                       bg-gradient-to-b from-[#0f172a]/95 via-[#1e1b4b]/90 to-[#312e81]/85 
                       backdrop-blur-2xl border-r border-white/10 
                       text-white flex flex-col shadow-lg"
          >
            {/* 🌟 Branding + Close Button */}
            <div className="px-6 py-5 border-b border-white/10 flex items-center justify-between">
              <h2 className="text-lg font-semibold leading-tight text-white drop-shadow-[0_0_6px_rgba(255,255,255,0.3)]">
                Community Health <br /> & Arts
              </h2>
              <button
                onClick={() => setIsOpen(false)}
                className="md:hidden text-gray-300 hover:text-white transition"
                title="Close Sidebar"
              >
                <FiX size={20} />
              </button>
            </div>

            {/* 🧭 Navigation Menu */}
            <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
              {menuItems.map((item) => (
                <motion.div
                  key={item.name}
                  whileHover={{ scale: 1.03, x: 5 }}
                  transition={{ type: "spring", stiffness: 200 }}
                >
                  <a
                    href="#"
                    className="flex items-center gap-3 px-4 py-2.5 rounded-xl 
                               text-gray-300 hover:text-white 
                               hover:bg-gradient-to-r hover:from-indigo-500/30 hover:to-purple-600/30 
                               transition-all duration-200"
                  >
                    <span className="text-lg">{item.icon}</span>
                    <span className="text-sm font-medium">{item.name}</span>
                  </a>
                </motion.div>
              ))}
            </nav>

            {/* 🧾 Footer */}
            <div className="px-4 py-3 border-t border-white/10 text-xs text-gray-400 text-center">
              © {new Date().getFullYear()} Community Arts
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
};

export default Sidebar;