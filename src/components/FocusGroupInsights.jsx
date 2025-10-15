import React, { useEffect, useState } from "react";
import axiosClient from "../api/axiosClient";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import AddFocusGroupForm from "./AddFocusGroupForm";

const FocusGroupInsights = ({ filters }) => {
  const [insights, setInsights] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchInsights = async () => {
    try {
      setLoading(true);
      const res = await axiosClient.get("/api/focus-groups");
      setInsights(res.data);
      toast.success("Focus group insights updated!");
    } catch (err) {
      console.error("Focus group fetch error:", err);
      toast.error("Failed to fetch focus group data.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInsights();
  }, []);

  // listen for global refresh
  useEffect(() => {
    const handleRefresh = () => fetchInsights();
    window.addEventListener("refreshDashboard", handleRefresh);
    return () => window.removeEventListener("refreshDashboard", handleRefresh);
  }, []);

  // apply filters (sentiment and date)
  const filteredInsights = insights.filter((i) => {
    const matchSentiment =
      !filters.sentiment ||
      (filters.sentiment === "positive" && i.sentiment > 0) ||
      (filters.sentiment === "neutral" && i.sentiment === 0) ||
      (filters.sentiment === "negative" && i.sentiment < 0);
    const matchFrom = !filters.from || new Date(i.createdAt) >= new Date(filters.from);
    const matchTo = !filters.to || new Date(i.createdAt) <= new Date(filters.to);
    return matchSentiment && matchFrom && matchTo;
  });

  if (loading) {
    return (
      <div className="text-center text-gray-400 animate-pulse">
        Loading focus group insights...
      </div>
    );
  }

  if (!filteredInsights.length) {
    return (
      <div className="text-center text-gray-400">
        No focus group insights available for the selected filters.
        <AddFocusGroupForm onAdded={fetchInsights} />
      </div>
    );
  }

  // aggregate sentiment
  const sentimentData = ["positive", "neutral", "negative"].map((sent) => ({
    sentiment: sent,
    count: filteredInsights.filter((i) =>
      sent === "positive"
        ? i.sentiment > 0
        : sent === "negative"
        ? i.sentiment < 0
        : i.sentiment === 0
    ).length,
  }));

  // top tags
  const allTags = filteredInsights.flatMap((i) => i.tags || []);
  const topTags = Array.from(new Set(allTags)).slice(0, 5);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 shadow-lg"
    >
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-semibold text-gray-200">
          🎯 Focus Group Insights
        </h3>
        <button
          onClick={fetchInsights}
          className="px-3 py-2 text-sm bg-gradient-to-r from-blue-500 to-purple-500 rounded-md text-white hover:opacity-90 transition"
        >
          Refresh
        </button>
      </div>

      <AddFocusGroupForm onAdded={fetchInsights} />

      <div className="w-full h-64 mt-8">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={sentimentData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#3a3a5a" />
            <XAxis dataKey="sentiment" stroke="#8884d8" />
            <YAxis stroke="#8884d8" />
            <Tooltip contentStyle={{ backgroundColor: "#1f1f2e", border: "none" }} />
            <Bar dataKey="count" fill="#a78bfa" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-8">
        <h4 className="text-md font-semibold text-gray-300 mb-3">
          Top Discussion Tags
        </h4>
        <div className="flex flex-wrap gap-2">
          {topTags.map((tag, idx) => (
            <span
              key={idx}
              className="px-3 py-1 text-sm bg-indigo-600/20 border border-indigo-500/30 rounded-lg text-indigo-200"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default FocusGroupInsights;