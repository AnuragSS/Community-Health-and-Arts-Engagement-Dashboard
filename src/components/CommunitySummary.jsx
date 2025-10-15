import React, { useState, useEffect } from "react";
import axios from "../api/axiosClient";
import { motion } from "framer-motion";
import toast from "react-hot-toast";

const CommunitySummary = () => {
  const [summary, setSummary] = useState("");
  const [displayedText, setDisplayedText] = useState("");
  const [loading, setLoading] = useState(true);
  const [typing, setTyping] = useState(false);

  const fetchSummary = async () => {
    try {
      setLoading(true);
      const res = await axios.get("/api/dashboard/summary");
      const { totals } = res.data;

      const text = `
${totals.activities} community activities, ${totals.participants} participants,
and ${totals.focusGroups || 0} focus groups have been recorded so far.
Engagement across ${totals.questionnaires} questionnaires shows active participation trends.
Overall, ${totals.participations} touchpoints reflect strong community engagement through arts and wellbeing.
      `.trim();

      setSummary(text);
      setTyping(true);
      setDisplayedText("");
      toast.success("Insights refreshed!");
    } catch (err) {
      console.error("Summary fetch error:", err);
      toast.error("Failed to load insights.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (typing && summary) {
      let i = 0;
      const interval = setInterval(() => {
        setDisplayedText(summary.slice(0, i + 1));
        i++;
        if (i === summary.length) {
          clearInterval(interval);
          setTyping(false);
        }
      }, 25);
      return () => clearInterval(interval);
    }
  }, [summary, typing]);

  useEffect(() => {
    fetchSummary();
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 shadow-lg relative"
    >
      <h3 className="text-lg font-semibold text-gray-200 mb-3">
        Community Summary Intelligence
      </h3>

      <p className="text-gray-300 whitespace-pre-line leading-relaxed">
        {loading
          ? "Loading summary..."
          : displayedText || "No summary data available."}
      </p>

      <button
        onClick={fetchSummary}
        disabled={loading}
        className="absolute bottom-6 right-6 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-md hover:opacity-90 transition"
      >
        {loading ? "Refreshing..." : "Refresh Insights"}
      </button>
    </motion.div>
  );
};

export default CommunitySummary;