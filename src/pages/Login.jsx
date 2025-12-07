// pages/Login.jsx - PHOTOGRAPHER LOGIN/SIGNUP
import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import ThemeToggleBtn from "../components/ThemeToggleBtn";
import axios from "axios";
import toast from "react-hot-toast";

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [state, setState] = useState("login"); // "login" | "register"
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: ""
  });
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");
  const [loading, setLoading] = useState(false);

  // Theme sync
  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem("theme", theme);
  }, [theme]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      let response;
      
      if (state === "register") {
        // ✅ Photographer Registration
        response = await axios.post("http://localhost:5000/api/user/register", {
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          password: formData.password,
          role: "photographer" // ✅ Photographer role
        });
      } else {
        // ✅ Photographer Login
        response = await axios.post("http://localhost:5000/api/user/login", {
          email: formData.email,
          password: formData.password
        }, {
          withCredentials: true // ✅ JWT cookie
        });
      }

      if (response.data.success) {
        toast.success(state === "register" ? "Welcome, Photographer!" : "Login successful!");
        navigate("/dashboard");
      } else {
        toast.error(response.data.message || "Something went wrong");
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Network error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-start bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-gray-900 dark:to-gray-800 pt-12">
      {/* Top Bar */}
      <div className="w-full flex justify-between items-center px-6">
        <button
          onClick={() => navigate(-1)}
          className="text-gray-700 dark:text-gray-300 hover:text-indigo-500 transition-colors text-sm flex items-center gap-2"
        >
          ← Back
        </button>
        <ThemeToggleBtn theme={theme} setTheme={setTheme} />
      </div>

      {/* Photographer Form */}
      <form onSubmit={handleSubmit} className="flex flex-col gap-5 mx-auto mt-16 items-start p-8 py-12 w-96 rounded-3xl shadow-2xl border border-gray-200 dark:border-gray-700 bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl">
        <div className="text-center w-full mb-8">
          <h1 className="text-4xl font-black bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            {state === "login" ? "Photographer" : "Join as"}
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2 text-sm">
            {state === "login" ? "Sign in to your account" : "Create your photographer account"}
          </p>
        </div>

        {state === "register" && (
          <>
            <div className="w-full">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Full Name</label>
              <input
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="John Doe"
                className="w-full p-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 outline-indigo-500 transition-all"
                required
              />
            </div>
            <div className="w-full">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Phone</label>
              <input
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+91 9876543210"
                className="w-full p-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 outline-indigo-500 transition-all"
              />
            </div>
          </>
        )}

        <div className="w-full">
          <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Email</label>
          <input
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="photographer@example.com"
            className="w-full p-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 outline-indigo-500 transition-all"
            required
          />
        </div>

        <div className="w-full">
          <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Password</label>
          <input
            name="password"
            type="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="••••••••"
            className="w-full p-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 outline-indigo-500 transition-all"
            required
          />
        </div>

        {/* Toggle Login/Register */}
        <p className="w-full text-center text-sm text-gray-600 dark:text-gray-400">
          {state === "register" ? "Already have an account?" : "New photographer?"}
          <button
            type="button"
            onClick={() => setState(state === "login" ? "register" : "login")}
            className="text-indigo-600 font-semibold ml-1 hover:underline"
          >
            {state === "register" ? "Sign In" : "Create Account"}
          </button>
        </p>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 disabled:opacity-50 text-white py-3 rounded-xl font-semibold text-lg transition-all duration-200"
        >
          {loading ? "Processing..." : (state === "register" ? "Create Account" : "Sign In")}
        </button>
      </form>
    </div>
  );
};

export default Login;
