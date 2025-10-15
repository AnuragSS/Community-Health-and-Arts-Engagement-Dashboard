import React from "react";
import axiosClient from "../api/axiosClient";
import toast from "react-hot-toast";
import { motion } from "framer-motion";

const DataExportPanel = () => {
  const handleExport = async (type) => {
    try {
      const endpoint = `/api/export/${type}`;
      const response = await axiosClient.get(endpoint, { responseType: "blob" });

      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", `community_export.${type}`);
      document.body.appendChild(link);
      link.click();
      toast.success(`Exported as ${type.toUpperCase()}!`);
    } catch (err) {
      console.error(`${type} export error:`, err);
      toast.error(`Failed to export ${type.toUpperCase()}.`);
    }
  };

  return (
    <motion.div
      className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 shadow-lg mt-10"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <h3 className="text-lg font-semibold text-gray-200 mb-4">📊 Data Export & Analytics</h3>
      <p className="text-gray-400 mb-4">
        Download community data in CSV or PDF format for reports or offline analysis.
      </p>
      <div className="flex gap-4">
        <button
          onClick={() => handleExport("csv")}
          className="px-4 py-2 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-md hover:opacity-90 transition"
        >
          Download CSV
        </button>
        <button
          onClick={() => handleExport("pdf")}
          className="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-md hover:opacity-90 transition"
        >
          Download PDF
        </button>
      </div>
    </motion.div>
  );
};

export default DataExportPanel;
