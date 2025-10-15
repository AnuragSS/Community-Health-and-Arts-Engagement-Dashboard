import React, { useState, useRef, useEffect } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { FiSend, FiTrash2, FiRefreshCw } from "react-icons/fi";
import toast from "react-hot-toast";
import { API_BASE_URL } from "../config";

const ChatPanel = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef(null);

  // 🔁 Auto-scroll when messages update
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // ✅ Handle send
  const handleSend = async () => {
    if (!input.trim()) return;
    const userMsg = { role: "user", content: input };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    await fetchGeminiResponse(input);
  };

  // ✅ Fetch Gemini AI summarization
  const fetchGeminiResponse = async (prompt) => {
    try {
      setLoading(true);
      const token = localStorage.getItem("VITE_API_TOKEN");

      const res = await axios.post(
        `${API_BASE_URL}/api/insights/summarize`, // ✅ Correct route
        { prompt },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      const aiMsg = {
        role: "assistant",
        content:
          res.data?.summary?.trim() ||
          "🤖 Gemini didn’t return a response. Please try again.",
      };

      setMessages((prev) => [...prev, aiMsg]);
    } catch (err) {
      console.error("Gemini error:", err);
      const errorMsg =
        err.response?.status === 404
          ? "⚠️ Gemini API route not found. Check backend route `/api/insights/summarize`."
          : "❌ Failed to summarize insights. Please try again.";

      toast.error(errorMsg);
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: errorMsg },
      ]);
    } finally {
      setLoading(false);
    }
  };

  // ✅ Clear chat
  const handleClear = () => {
    setMessages([]);
    toast.success("Chat cleared");
  };

  // ✅ Retry last query
  const handleRetry = async () => {
    const lastUser = messages.filter((m) => m.role === "user").slice(-1)[0];
    if (lastUser) await fetchGeminiResponse(lastUser.content);
  };

  return (
    <motion.div
      className="p-6 rounded-2xl bg-white/10 backdrop-blur-lg shadow-lg border border-white/10"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <h2 className="text-lg font-semibold mb-4 text-white">
        💬 AI Insights Summarizer
      </h2>

      {/* Chat Messages */}
      <div className="h-[300px] overflow-y-auto space-y-4 p-3 bg-white/5 rounded-lg border border-white/10">
        {messages.map((msg, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, x: msg.role === "user" ? 50 : -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
            className={`p-3 rounded-lg max-w-[80%] text-sm leading-relaxed ${
              msg.role === "user"
                ? "ml-auto bg-gradient-to-r from-blue-500/50 to-indigo-600/50 text-white"
                : "bg-white/10 text-gray-200 border border-white/10"
            }`}
          >
            {msg.content}
          </motion.div>
        ))}

        {loading && (
          <div className="text-gray-400 italic text-sm animate-pulse">
            Gemini is thinking...
          </div>
        )}

        <div ref={chatEndRef} />
      </div>

      {/* Input Controls */}
      <div className="flex items-center gap-3 mt-4">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask Gemini to summarize insights..."
          className="flex-1 p-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
        />
        <button
          onClick={handleSend}
          disabled={loading}
          className="p-3 rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 hover:opacity-90 transition disabled:opacity-50"
          title="Send"
        >
          <FiSend size={18} />
        </button>
        <button
          onClick={handleRetry}
          disabled={loading}
          className="p-3 rounded-lg bg-yellow-500/30 hover:bg-yellow-500/50 transition disabled:opacity-50"
          title="Retry last query"
        >
          <FiRefreshCw size={18} />
        </button>
        <button
          onClick={handleClear}
          className="p-3 rounded-lg bg-red-500/30 hover:bg-red-500/50 transition"
          title="Clear chat"
        >
          <FiTrash2 size={18} />
        </button>
      </div>
    </motion.div>
  );
};

export default ChatPanel;