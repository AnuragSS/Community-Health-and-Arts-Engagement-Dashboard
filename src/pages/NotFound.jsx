import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const NotFound = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-white bg-gradient-to-br from-[#0a051a] to-[#1a1040]">
      <motion.h1
        className="text-8xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-purple-400 to-indigo-400 drop-shadow-lg"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        404
      </motion.h1>
      <p className="text-lg text-gray-400 mt-4">
        The page you’re looking for doesn’t exist.
      </p>

      <Link
        to="/"
        className="mt-6 px-6 py-3 rounded-md bg-gradient-to-r from-purple-500 to-indigo-600 text-white font-medium hover:opacity-90 transition"
      >
        Back to Dashboard
      </Link>
    </div>
  );
};

export default NotFound;
