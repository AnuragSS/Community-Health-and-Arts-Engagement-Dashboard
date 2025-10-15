import React, { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
  LineChart,
  Line,
  Legend,
} from "recharts";
import { motion } from "framer-motion";
import axios from "axios";
import toast from "react-hot-toast";
import { API_BASE_URL, defaultHeaders } from "../config";

const ParticipantInsights = () => {
  const [barData, setBarData] = useState([]);
  const [trendData, setTrendData] = useState([]);

  useEffect(() => {
    const fetchParticipants = async () => {
      try {
        const res = await axios.get(`${API_BASE_URL}/participants`, {
          headers: defaultHeaders(),
        });
        console.log("✅ Loaded participant data:", res.data);

        if (res.data?.length) {
          const grouped = groupByAge(res.data);
          setBarData(grouped);
        } else {
          setBarData(mockParticipation());
        }
      } catch (err) {
        console.error("❌ Fetch failed:", err);
        toast.error("Using mock analytics");
        setBarData(mockParticipation());
      } finally {
        setTrendData(mockTrends());
      }
    };
    fetchParticipants();
  }, []);

  const groupByAge = (participants) => {
    const groups = { "<18": 0, "18-30": 0, "31-50": 0, "51+": 0 };
    participants.forEach((p) => {
      const age = Number(p.age) || 0;
      if (age < 18) groups["<18"]++;
      else if (age <= 30) groups["18-30"]++;
      else if (age <= 50) groups["31-50"]++;
      else groups["51+"]++;
    });
    return Object.entries(groups).map(([ageGroup, participants]) => ({
      ageGroup,
      participants,
    }));
  };

  const mockParticipation = () => [
    { ageGroup: "<18", participants: 5 },
    { ageGroup: "18-30", participants: 8 },
    { ageGroup: "31-50", participants: 3 },
    { ageGroup: "51+", participants: 2 },
  ];

  const mockTrends = () => [
    { day: "Mon", value: 2 },
    { day: "Tue", value: 3 },
    { day: "Wed", value: 4 },
    { day: "Thu", value: 5 },
    { day: "Fri", value: 6 },
    { day: "Sat", value: 4 },
    { day: "Sun", value: 3 },
  ];

  return (
    <motion.div
      className="p-6 rounded-2xl border border-[#5b3e9d] text-white shadow-xl"
      style={{ background: "#120a23" }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold text-purple-300">
          👥 Participation Analytics
        </h2>
        <p className="text-sm text-gray-400">Last 7 Days</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* 🔹 Line Chart - Trend */}
        <div
          className="rounded-xl border border-[#6b4faf] shadow-lg p-4"
          style={{
            background:
              "linear-gradient(145deg, rgba(36,19,66,0.9) 0%, rgba(26,11,49,1) 100%)",
            height: "320px",
          }}
        >
          <h3 className="text-sm text-gray-300 mb-3 font-medium">
            Weekly Participation Trend
          </h3>
          <ResponsiveContainer width="100%" height="85%">
            <LineChart data={trendData}>
              <defs>
                <linearGradient id="lineGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#a855f7" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#a855f7" stopOpacity={0.1} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#2a1d48" />
              <XAxis dataKey="day" stroke="#c9b9ff" />
              <YAxis stroke="#c9b9ff" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#2e1f4d",
                  borderRadius: "8px",
                  color: "#fff",
                  border: "1px solid #6b4faf",
                }}
              />
              <Legend wrapperStyle={{ color: "#b6a4ff" }} />
              <Line
                type="monotone"
                dataKey="value"
                stroke="url(#lineGradient)"
                strokeWidth={3}
                dot={{ r: 5, fill: "#a855f7", strokeWidth: 2, stroke: "#fff" }}
                activeDot={{
                  r: 7,
                  fill: "#c084fc",
                  stroke: "#fff",
                  strokeWidth: 2,
                }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* 🔹 Bar Chart - Age Groups */}
        <div
          className="rounded-xl border border-[#6b4faf] shadow-lg p-4"
          style={{
            background:
              "linear-gradient(145deg, rgba(36,19,66,0.9) 0%, rgba(26,11,49,1) 100%)",
            height: "320px",
          }}
        >
          <h3 className="text-sm text-gray-300 mb-3 font-medium">
            Participants by Age Group
          </h3>
          <ResponsiveContainer width="100%" height="85%">
            <BarChart data={barData} barSize={40}>
              <defs>
                <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#8b5cf6" stopOpacity={0.9} />
                  <stop offset="100%" stopColor="#4c1d95" stopOpacity={0.4} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#2a1d48" />
              <XAxis dataKey="ageGroup" stroke="#c9b9ff" />
              <YAxis stroke="#c9b9ff" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#2e1f4d",
                  borderRadius: "8px",
                  color: "#fff",
                  border: "1px solid #6b4faf",
                }}
              />
              <Legend wrapperStyle={{ color: "#b6a4ff" }} />
              <Bar
                dataKey="participants"
                fill="url(#barGradient)"
                radius={[10, 10, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </motion.div>
  );
};

export default ParticipantInsights;