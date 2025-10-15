import React, { useState } from "react";
import axiosClient from "../api/axiosClient";
import { useNavigate, Link } from "react-router-dom";
import toast from "react-hot-toast";
import { motion } from "framer-motion";

const Register = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.password) {
      toast.error("All fields are required.");
      return;
    }

    try {
      setLoading(true);
      const res = await axiosClient.post("/api/auth/register", form);

      if (res.status === 200 || res.status === 201) {
        toast.success("✅ Account created successfully! Please log in.");
        navigate("/login");
      }
    } catch (err) {
      console.error("Registration error:", err);
      const message =
        err.response?.data?.error || "Registration failed. Try again.";
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-[#0a051a] to-[#1a1040] text-white">
      <motion.form
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-white/10 backdrop-blur-xl p-10 rounded-2xl shadow-2xl w-[90%] sm:w-[400px] border border-white/10"
      >
        <h2 className="text-2xl font-bold mb-8 text-center bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
          Create Your Account
        </h2>

        <div className="space-y-5">
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={form.name}
            onChange={handleChange}
            className="w-full p-3 rounded-md bg-white/10 border border-white/20 text-white 
                       placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 transition"
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={form.email}
            onChange={handleChange}
            className="w-full p-3 rounded-md bg-white/10 border border-white/20 text-white 
                       placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 transition"
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            className="w-full p-3 rounded-md bg-white/10 border border-white/20 text-white 
                       placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 transition"
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-md bg-gradient-to-r from-blue-500 to-purple-600 
                       hover:opacity-90 transition disabled:opacity-50 font-medium"
          >
            {loading ? "Creating Account..." : "Register"}
          </button>
        </div>

        <p className="text-center text-sm mt-6 text-gray-400">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-purple-400 hover:text-purple-300 font-medium transition"
          >
            Login here
          </Link>
        </p>
      </motion.form>
    </div>
  );
};

export default Register;