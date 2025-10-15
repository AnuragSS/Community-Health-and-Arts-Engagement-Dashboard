import React, { useState } from "react";
import axiosClient from "../api/axiosClient";
import toast from "react-hot-toast";
import { motion } from "framer-motion";

const AddFocusGroupForm = ({ onAdded }) => {
  const [form, setForm] = useState({
    content: "",
    sentiment: 0,
    tags: "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.content.trim()) {
      toast.error("Please provide focus group feedback.");
      return;
    }

    try {
      setLoading(true);
      const payload = {
        content: form.content,
        sentiment: Number(form.sentiment),
        tags: form.tags ? form.tags.split(",").map((t) => t.trim()) : [],
      };

      await axiosClient.post("/api/focus-groups", payload);
      toast.success("Focus group entry added successfully!");
      setForm({ content: "", sentiment: 0, tags: "" });
      if (onAdded) onAdded();
    } catch (err) {
      console.error("Add focus group error:", err);
      toast.error("Failed to add focus group entry.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 shadow-lg"
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <h3 className="text-lg font-semibold text-gray-200 mb-4">
        🗣️ Add Focus Group Entry
      </h3>

      <form onSubmit={handleSubmit} className="space-y-4">
        <textarea
          name="content"
          value={form.content}
          onChange={handleChange}
          placeholder="What did participants say?"
          rows={4}
          className="w-full bg-white/10 border border-white/20 rounded-md px-4 py-2 text-sm text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="number"
            name="sentiment"
            value={form.sentiment}
            onChange={handleChange}
            placeholder="Sentiment (-5 to +5)"
            className="bg-white/10 border border-white/20 rounded-md px-4 py-2 text-sm text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <input
            type="text"
            name="tags"
            value={form.tags}
            onChange={handleChange}
            placeholder="Tags (comma-separated)"
            className="bg-white/10 border border-white/20 rounded-md px-4 py-2 text-sm text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-2.5 mt-3 rounded-md bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-medium hover:opacity-90 transition disabled:opacity-50"
        >
          {loading ? "Adding..." : "Add Focus Group"}
        </button>
      </form>
    </motion.div>
  );
};

export default AddFocusGroupForm;
