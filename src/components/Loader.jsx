import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const Loader = ({ onFinish }) => {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShow(false);
      if (onFinish) onFinish();
    }, 2200);
    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-br from-[#0f172a] via-[#1e1b4b] to-[#312e81]"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Logo Pulse */}
          <motion.div
            className="text-white text-2xl font-semibold tracking-wide"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: [0.8, 1.05, 1], opacity: 1 }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
          >
            Community Health & Arts Engagement
          </motion.div>

          {/* Subtext shimmer */}
          <motion.div
            className="mt-3 text-sm text-gray-400"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 0.6] }}
            transition={{ duration: 1.5, repeat: Infinity, repeatType: "reverse" }}
          >
            Initializing Dashboard...
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Loader;