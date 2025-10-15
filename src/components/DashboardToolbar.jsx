import React from "react";
import { motion } from "framer-motion";

const DashboardToolbar = ({ onRefresh, filters, setFilters }) => {
  const handleChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  return (
    <motion.div
      className="flex flex-wrap items-center justify-between gap-4 bg-white/5 backdrop-blur-xl rounded-2xl p-4 border border-white/10 shadow-lg"
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* Filters */}
      <div className="flex flex-wrap gap-3 items-center">
        <select
          name="activityType"
          value={filters.activityType}
          onChange={handleChange}
          className="bg-white/10 border border-white/20 rounded-md px-3 py-1 text-sm text-white focus:outline-none"
        >
          <option value="">All Activity Types</option>
          <option value="WORKSHOP">Workshop</option>
          <option value="EXHIBITION">Exhibition</option>
          <option value="PERFORMANCE">Performance</option>
          <option value="TRAINING">Training</option>
          <option value="MEETING">Meeting</option>
          <option value="OTHER">Other</option>
        </select>

        <select
          name="sentiment"
          value={filters.sentiment}
          onChange={handleChange}
          className="bg-white/10 border border-white/20 rounded-md px-3 py-1 text-sm text-white focus:outline-none"
        >
          <option value="">All Sentiments</option>
          <option value="positive">Positive</option>
          <option value="neutral">Neutral</option>
          <option value="negative">Negative</option>
        </select>

        <input
          type="date"
          name="from"
          value={filters.from}
          onChange={handleChange}
          className="bg-white/10 border border-white/20 rounded-md px-3 py-1 text-sm text-white focus:outline-none"
        />
        <input
          type="date"
          name="to"
          value={filters.to}
          onChange={handleChange}
          className="bg-white/10 border border-white/20 rounded-md px-3 py-1 text-sm text-white focus:outline-none"
        />
      </div>

      {/* Global Refresh */}
      <button
        onClick={onRefresh}
        className="px-4 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-sm rounded-md hover:opacity-90 transition"
      >
        🔄 Refresh Dashboard
      </button>
    </motion.div>
  );
};

export default DashboardToolbar;
