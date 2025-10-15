import React from "react";
import { motion, useMotionValue, useTransform } from "framer-motion";

/**
 * A smooth parallax background with gradient and glow.
 * Reacts to mouse movement for a 3D-depth effect.
 */
const Background3D = () => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useTransform(mouseY, [0, window.innerHeight], [8, -8]);
  const rotateY = useTransform(mouseX, [0, window.innerWidth], [-8, 8]);

  const handleMouseMove = (e) => {
    mouseX.set(e.clientX);
    mouseY.set(e.clientY);
  };

  return (
    <motion.div
      className="fixed inset-0 -z-10 overflow-hidden"
      onMouseMove={handleMouseMove}
      style={{
        perspective: 1000,
        rotateX,
        rotateY,
      }}
    >
      {/* Gradient base layer */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-900 via-purple-900 to-slate-900 opacity-95" />

      {/* Moving light layer */}
      <motion.div
        className="absolute -top-1/2 -left-1/2 w-[200%] h-[200%] bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.1)_0%,transparent_70%)]"
        animate={{
          x: [0, 50, -50, 0],
          y: [0, -50, 50, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 30,
          ease: "linear",
        }}
      />

      {/* Subtle grain for realism */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/noise.png')] opacity-10 mix-blend-overlay" />
    </motion.div>
  );
};

export default Background3D;