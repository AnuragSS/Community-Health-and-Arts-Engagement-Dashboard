import React, { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";
import axiosClient from "../api/axiosClient";
import toast from "react-hot-toast";
import { motion } from "framer-motion";
import AddActivityForm from "./AddActivityForm";

const ActivityOverview = ({ filters }) => {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchActivities = async () => {
    try {
      setLoading(true);
      const res = await axiosClient.get("/api/activities");
      setActivities(res.data);
      toast.success("Activities refreshed!");
    } catch (err) {
      console.error("Activity fetch error:", err);
      toast.error("Failed to load activities.");
    } finally {
      setLoading(false);
    }
  };

  // listen for global refresh
  useEffect(() => {
    const handleRefresh = () => fetchActivities();
    window.addEventListener("refreshDashboard", handleRefresh);
    return () => window.removeEventListener("refreshDashboard", handleRefresh);
  }, []);

  useEffect(() => {
    fetchActivities();
  }, []);

  // apply filters
  const filteredActivities = activities.filter((a) => {
    const matchType =
      !filters.activityType || a.activityType === filters.activityType;
    const matchFrom = !filters.from || new Date(a.date) >= new Date(filters.from);
    const matchTo = !filters.to || new Date(a.date) <= new Date(filters.to);
    return matchType && matchFrom && matchTo;
  });

  if (loading) {
    return (
      <div className="text-center text-gray-400 mt-10 animate-pulse">
        Loading activities...
      </div>
    );
  }

  if (!filteredActivities.length) {
    return (
      <div className="text-center text-gray-400 mt-10">
        No activities found. Try adjusting filters or add one below!
        <AddActivityForm onAdded={fetchActivities} />
      </div>
    );
  }

  // group by type
  const activityCounts = filteredActivities.reduce((acc, a) => {
    acc[a.activityType] = (acc[a.activityType] || 0) + 1;
    return acc;
  }, {});
  const chartData = Object.entries(activityCounts).map(([type, count]) => ({
    type,
    count,
  }));

  return (
    <div className="space-y-10 mt-10">
      <AddActivityForm onAdded={fetchActivities} />

      <div className="flex justify-between items-center">
        <h3 className="text-xl font-semibold text-gray-100">
          🎨 Activity Overview
        </h3>
        <button
          onClick={fetchActivities}
          className="px-4 py-2 text-sm bg-gradient-to-r from-indigo-500 to-purple-600 rounded-md text-white hover:opacity-90 transition"
        >
          Refresh
        </button>
      </div>

      <motion.div
        className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 shadow-lg"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#3a3a5a" />
            <XAxis dataKey="type" stroke="#a78bfa" />
            <YAxis stroke="#a78bfa" />
            <Tooltip
              contentStyle={{
                backgroundColor: "#1f1f2e",
                border: "none",
                color: "#fff",
              }}
            />
            <Bar dataKey="count" fill="#8b5cf6" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {Object.keys(activityCounts).map((type, i) => (
          <motion.div
            key={type}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-gradient-to-br from-indigo-600 to-purple-600 text-white rounded-xl p-4 text-center shadow-lg hover:scale-105 transform transition-transform"
          >
            <p className="text-sm opacity-80">{type}</p>
            <h2 className="text-xl font-bold">{activityCounts[type]}</h2>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default ActivityOverview;