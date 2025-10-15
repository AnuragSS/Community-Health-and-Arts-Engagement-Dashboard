import React, { useEffect, useState } from "react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import { motion } from "framer-motion";
import axiosClient from "../api/axiosClient";
import toast from "react-hot-toast";

const DashboardPanel = () => {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const res = await axiosClient.get("/api/dashboard/summary");
        setData(res.data);
        toast.success("Dashboard analytics loaded!");
      } catch (err) {
        console.error("Dashboard fetch error:", err);
        setError("Failed to fetch dashboard data.");
        toast.error("Error loading dashboard data.");
      }
    };
    fetchDashboard();
  }, []);

  if (error) {
    return (
      <div className="text-center text-red-400 mt-10">
        {error} Please ensure your backend is running and token is valid.
      </div>
    );
  }

  if (!data) {
    return (
      <div className="text-center text-gray-400 mt-10 animate-pulse">
        Loading dashboard analytics...
      </div>
    );
  }

  const totals = data?.totals || {};
  const activityData =
    data?.recentActivity?.map((d) => ({
      date: new Date(d.date).toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
      }),
      count: d.count,
    })) || [];

  const cards = [
    { label: "Users", value: totals.users ?? 0, color: "from-blue-500 to-cyan-400" },
    { label: "Participants", value: totals.participants ?? 0, color: "from-purple-500 to-pink-500" },
    { label: "Activities", value: totals.activities ?? 0, color: "from-indigo-500 to-violet-500" },
    { label: "Questionnaires", value: totals.questionnaires ?? 0, color: "from-teal-500 to-green-400" },
    { label: "Participations", value: totals.participations ?? 0, color: "from-amber-500 to-orange-400" },
  ];

  return (
    <div className="space-y-10 mt-4">
      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
        {cards.map((c, i) => (
          <motion.div
            key={c.label}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className={`p-5 rounded-2xl bg-gradient-to-br ${c.color} text-white shadow-lg hover:scale-105 transform transition-transform`}
          >
            <p className="text-sm opacity-90">{c.label}</p>
            <h2 className="text-2xl font-semibold mt-1">{c.value}</h2>
          </motion.div>
        ))}
      </div>

      {/* Chart */}
      <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 shadow-lg">
        <h3 className="text-lg font-semibold text-gray-200 mb-4">
          Participation Trends (Last 7 Days)
        </h3>
        {activityData.length > 0 ? (
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={activityData}>
              <defs>
                <linearGradient id="colorActivity" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#a78bfa" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0.1} />
                </linearGradient>
              </defs>
              <XAxis dataKey="date" stroke="#8884d8" />
              <YAxis stroke="#8884d8" />
              <Tooltip contentStyle={{ backgroundColor: "#1f1f2e", border: "none" }} />
              <CartesianGrid strokeDasharray="3 3" stroke="#3a3a5a" />
              <Area
                type="monotone"
                dataKey="count"
                stroke="#a78bfa"
                fillOpacity={1}
                fill="url(#colorActivity)"
              />
            </AreaChart>
          </ResponsiveContainer>
        ) : (
          <p className="text-gray-400 text-center py-8">No recent participation data available.</p>
        )}
      </div>
    </div>
  );
};

export default DashboardPanel;