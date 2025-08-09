import React from "react";
import { motion } from "framer-motion";
import { BugIcon } from "lucide-react";
import { useEffect, useState } from "react";

const AuthForm = ({ formType, formData, setFormData, handleSubmit }) => {
  const isSignup = formType === "signup";
  const [localUserType, setLocalUserType] = useState(null);

  useEffect(() => {
    const storedUserType = localStorage.getItem("userType");
    setLocalUserType(storedUserType);
  }, []);
  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen px-4 overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="z-10 flex items-center gap-2 text-white text-4xl font-extrabold mb-6 tracking-wide"
      >
        <BugIcon className="w-10 h-10 text-red-500 animate-bounce" />
        <span className="bg-gradient-to-r from-red-600 to-indigo-400 text-transparent bg-clip-text">
          Bug Tracking System
        </span>
      </motion.div>

      <motion.form
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        onSubmit={handleSubmit}
        className="z-10 bg-[#1E1E2F] text-white shadow-2xl border border-[#2D2D3A] rounded-xl px-10 pt-8 pb-10 w-full max-w-md backdrop-blur-md"
      >
        <h2
          className="text-3xl font-bold mb-8 text-center capitalize tracking-wide bg-gradient-to-r from-red-600 to-indigo-600 text-transparent
        bg-clip-text"
        >
          {isSignup ? "Create Account" : "Login"}
        </h2>

        {isSignup && (
          <input
            type="text"
            placeholder="Full Name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="mb-4 w-full px-4 py-2 bg-[#2D2D3A] border border-[#3D3D4A] text-white rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
            required
          />
        )}

        <input
          type="email"
          placeholder="Email"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          className="mb-4 w-full px-4 py-2 bg-[#2D2D3A] border border-[#3D3D4A] text-white rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={formData.password}
          onChange={(e) =>
            setFormData({ ...formData, password: e.target.value })
          }
          className="mb-4 w-full px-4 py-2 bg-[#2D2D3A] border border-[#3D3D4A] text-white rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
          required
        />

        {isSignup && (
          <select
            value={formData.userType}
            onChange={(e) =>
              setFormData({ ...formData, userType: e.target.value })
            }
            className="mb-4 w-full px-4 py-2 bg-[#2D2D3A] border border-[#3D3D4A] text-white rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
            required
          >
            <option value="">Select Role</option>

            {localUserType === "superadmin" && (
              <option value="manager">Manager</option>
            )}

            {/* Both superadmin and manager can create these */}
            <option value="qa">QA</option>
            <option value="developer">Developer</option>
          </select>
        )}

        <button
          type="submit"
          className="bg-gradient-to-r from-red-600 to-indigo-600 hover:from-red-700 hover:to-indigo-700 transition-all text-white font-bold px-4 py-2 rounded-md w-full shadow-md"
        >
          {isSignup ? "Sign Up" : "Login"}
        </button>
      </motion.form>
    </div>
  );
};

export default AuthForm;
