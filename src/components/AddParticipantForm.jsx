import React, { useState } from "react";
import axiosClient from "../api/axiosClient";
import toast from "react-hot-toast";
import { motion } from "framer-motion";

const AddParticipantForm = ({ onAdded }) => {
  const [form, setForm] = useState({
    name: "",
    age: "",
    gender: "",
    postcode: "",
  });
  const [loading, setLoading] = useState(false);

  // Handle input updates
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Submit new participant
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Client-side validation
    if (!form.name || !form.age || !form.gender || !form.postcode) {
      toast.error("⚠️ Please fill in all fields before submitting.");
      return;
    }

    try {
      setLoading(true);

      // ✅ Attach token automatically via axiosClient interceptor
      const res = await axiosClient.post("/api/participants", form);

      if (res.status === 201) {
        toast.success("🎉 Participant added successfully!");
        setForm({ name: "", age: "", gender: "", postcode: "" });

        // Optional: Trigger dashboard refresh if callback provided
        if (onAdded) onAdded();
      } else {
        toast.error("Unexpected response from server.");
      }
    } catch (err) {
      console.error("❌ Add participant error:", err);

      if (err.response) {
        if (err.response.status === 401) {
          toast.error("Session expired. Please log in again.");
          localStorage.removeItem("VITE_API_TOKEN");
          setTimeout(() => (window.location.href = "/login"), 1500);
        } else if (err.response.status === 400) {
          toast.error(err.response.data?.message || "Invalid data provided.");
        } else if (err.response.status === 500) {
          toast.error("Server error. Please check backend logs.");
        } else {
          toast.error("Failed to add participant. Please try again.");
        }
      } else {
        toast.error("Network error — please check your connection.");
      }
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
        Add New Participant
      </h3>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Name + Age */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Full Name"
            className="bg-white/10 border border-white/20 rounded-md px-4 py-2 text-sm text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <input
            type="number"
            name="age"
            value={form.age}
            onChange={handleChange}
            placeholder="Age"
            className="bg-white/10 border border-white/20 rounded-md px-4 py-2 text-sm text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        {/* Gender + Postcode */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <select
            name="gender"
            value={form.gender}
            onChange={handleChange}
            className="bg-white/10 border border-white/20 rounded-md px-4 py-2 text-sm text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="">Select Gender</option>
            <option value="Female">Female</option>
            <option value="Male">Male</option>
            <option value="Non-Binary">Non-Binary</option>
            <option value="Prefer not to say">Prefer not to say</option>
          </select>

          <input
            type="text"
            name="postcode"
            value={form.postcode}
            onChange={handleChange}
            placeholder="Postcode"
            className="bg-white/10 border border-white/20 rounded-md px-4 py-2 text-sm text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className={`w-full py-2.5 mt-3 rounded-md bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-medium hover:opacity-90 transition disabled:opacity-50 ${
            loading ? "cursor-not-allowed" : ""
          }`}
        >
          {loading ? "Adding..." : "Add Participant"}
        </button>
      </form>
    </motion.div>
  );
};

export default AddParticipantForm;