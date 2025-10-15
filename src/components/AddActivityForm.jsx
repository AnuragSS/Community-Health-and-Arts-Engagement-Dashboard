import React, { useState } from "react";
import axiosClient from "../api/axiosClient";
import toast from "react-hot-toast";
import { motion } from "framer-motion";

const AddActivityForm = ({ onAdded }) => {
  const [form, setForm] = useState({
    activityType: "",
    activityName: "",
    date: "",
    duration: "",
    location: "",
    notes: "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.activityType || !form.activityName) {
      toast.error("Please fill in all required fields.");
      return;
    }

    try {
      setLoading(true);
      await axiosClient.post("/api/activities", form);
      toast.success("✅ Activity created successfully!");
      setForm({
        activityType: "",
        activityName: "",
        date: "",
        duration: "",
        location: "",
        notes: "",
      });
      if (onAdded) onAdded(); // 🔄 refresh parent dashboard
    } catch (err) {
      console.error("❌ Activity creation error:", err);
      toast.error("Failed to create activity. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 shadow-lg"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <h3 className="text-lg font-semibold text-gray-200 mb-4">
        ➕ Add New Activity
      </h3>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Activity Type & Name */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <select
            name="activityType"
            value={form.activityType}
            onChange={handleChange}
            className="bg-white/10 border border-white/20 rounded-md px-4 py-2 text-sm text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="">Select Type</option>
            <option value="WORKSHOP">Workshop</option>
            <option value="EXHIBITION">Exhibition</option>
            <option value="PERFORMANCE">Performance</option>
            <option value="TRAINING">Training</option>
            <option value="MEETING">Meeting</option>
            <option value="OTHER">Other</option>
          </select>

          <input
            type="text"
            name="activityName"
            value={form.activityName}
            onChange={handleChange}
            placeholder="Activity Name"
            className="bg-white/10 border border-white/20 rounded-md px-4 py-2 text-sm text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        {/* Date & Duration */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="datetime-local"
            name="date"
            value={form.date}
            onChange={handleChange}
            className="bg-white/10 border border-white/20 rounded-md px-4 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <input
            type="number"
            name="duration"
            value={form.duration}
            onChange={handleChange}
            placeholder="Duration (minutes)"
            className="bg-white/10 border border-white/20 rounded-md px-4 py-2 text-sm text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        {/* Location & Notes */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            name="location"
            value={form.location}
            onChange={handleChange}
            placeholder="Location"
            className="bg-white/10 border border-white/20 rounded-md px-4 py-2 text-sm text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <input
            type="text"
            name="notes"
            value={form.notes}
            onChange={handleChange}
            placeholder="Notes (optional)"
            className="bg-white/10 border border-white/20 rounded-md px-4 py-2 text-sm text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={loading}
          className="w-full py-2.5 mt-3 rounded-md bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-medium hover:opacity-90 transition disabled:opacity-50"
        >
          {loading ? "Creating..." : "Create Activity"}
        </button>
      </form>
    </motion.div>
  );
};

export default AddActivityForm;
