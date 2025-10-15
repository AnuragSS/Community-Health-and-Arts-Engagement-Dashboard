import React from "react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { motion } from "framer-motion";

const ChartPanel = () => {
  // Mock data
  const participationData = [
    { date: "Mon", value: 32 },
    { date: "Tue", value: 45 },
    { date: "Wed", value: 52 },
    { date: "Thu", value: 40 },
    { date: "Fri", value: 61 },
    { date: "Sat", value: 74 },
    { date: "Sun", value: 68 },
  ];

  const activityBreakdown = [
    { name: "Workshops", count: 45 },
    { name: "Exhibitions", count: 30 },
    { name: "Performances", count: 22 },
    { name: "Meetings", count: 15 },
  ];

  return (
    <div className="mt-10 w-full flex flex-col gap-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex items-center justify-between"
      >
        <h2 className="text-xl sm:text-2xl font-semibold tracking-wide text-white">
          Participation Analytics
        </h2>
        <span className="text-sm text-gray-400">Last 7 Days</span>
      </motion.div>

      {/* Line Chart */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="w-full h-64 bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl shadow-xl p-4 sm:p-6"
      >
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={participationData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#444" />
            <XAxis dataKey="date" stroke="#aaa" />
            <YAxis stroke="#aaa" />
            <Tooltip
              contentStyle={{
                backgroundColor: "#1e1b4b",
                color: "#fff",
                borderRadius: "10px",
              }}
            />
            <Line
              type="monotone"
              dataKey="value"
              stroke="#818cf8"
              strokeWidth={3}
              dot={{ r: 4, fill: "#c084fc" }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Bar Chart */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="w-full h-64 bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl shadow-xl p-4 sm:p-6"
      >
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={activityBreakdown}>
            <CartesianGrid strokeDasharray="3 3" stroke="#444" />
            <XAxis dataKey="name" stroke="#aaa" />
            <YAxis stroke="#aaa" />
            <Tooltip
              contentStyle={{
                backgroundColor: "#1e1b4b",
                color: "#fff",
                borderRadius: "10px",
              }}
            />
            <Bar
              dataKey="count"
              fill="url(#colorGradient)"
              radius={[6, 6, 0, 0]}
            />
            <defs>
              <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#818cf8" stopOpacity={0.9} />
                <stop offset="95%" stopColor="#c084fc" stopOpacity={0.8} />
              </linearGradient>
            </defs>
          </BarChart>
        </ResponsiveContainer>
      </motion.div>
    </div>
  );
};

export default ChartPanel;