// pages/Login.jsx - PHOTOGRAPHER LOGIN/SIGNUP (BLACK & WHITE EDITION)
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import ThemeToggleBtn from "../components/ThemeToggleBtn";
import axios from "axios";
import toast from "react-hot-toast";
import { useAppContext } from "../context/AppContext";

const Login = () => {
  const navigate = useNavigate();
  const { backendUrl } = useAppContext();

  const [state, setState] = useState("login"); // login | register-step1 | register-step2
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
  });
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem("theme", theme);
  }, [theme]);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleNextStep = () => {
    if (!formData.name.trim() || !formData.phone.trim())
      return toast.error("Enter name & phone");
    setState("register-step2");
  };

  const handlePrevStep = () => setState("register-step1");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      let response;

      if (state === "register-step2") {
        response = await axios.post(`${backendUrl}/api/user/register`, {
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          password: formData.password,
          role: "photographer",
        });
      } else {
        response = await axios.post(
          `${backendUrl}/api/user/login`,
          {
            email: formData.email,
            password: formData.password,
          },
          { withCredentials: true }
        );
      }

      if (response.data.success) {
        toast.success(
          state === "register-step2"
            ? "Account created!"
            : "Logged in successfully"
        );
        navigate("/dashboard");
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Error occurred");
    } finally {
      setLoading(false);
    }
  };

  const getProgressWidth = () => {
    if (state === "register-step1") return "50%";
    return "100%";
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-start pt-5 px-30 bg-white dark:bg-black transition-all duration-500">
      {/* Top Bar */}
      <div className="w-full flex justify-between items-center px-6">
        <button
          onClick={() => navigate(-1)}
          className="text-black dark:text-white hover:opacity-70 transition-all"
        >
          ← Back
        </button>
        <ThemeToggleBtn theme={theme} setTheme={setTheme} />
      </div>

      {/* Card */}
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-6 mx-auto mt-16 p-10 w-96 rounded-3xl 
          shadow-2xl border border-black dark:border-white bg-white/90 
          dark:bg-black/60 backdrop-blur-xl relative overflow-hidden 
          hover:scale-105 transition-all duration-500"
      >
        {/* Progress Bar */}
        <div className="absolute top-0 left-0 right-0 h-2  bg-gray-300 dark:bg-gray-700 overflow-hidden">
          <div
            className="h-full bg-black dark:bg-white transition-all duration-500"
            style={{ width: getProgressWidth() }}
          ></div>
        </div>

        {/* Title */}
        <div className="text-center w-full mt-3">
          <h1 className="text-3xl font-bold text-black dark:text-white">
            {state === "login"
              ? "Photographer Login"
              : state === "register-step1"
              ? "Join as Photographer"
              : "Complete Signup"}
          </h1>
          <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">
            {state === "login"
              ? "Sign in to continue"
              : state === "register-step1"
              ? "Enter basic details"
              : "Final Step"}
          </p>
        </div>

        {/* STEP 1 */}
        {state === "register-step1" && (
          <>
            <div className="w-full">
              <label className="text-sm text-black dark:text-white">
                Full Name
              </label>
              <input
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full p-3 rounded-xl border border-black dark:border-white bg-transparent text-black dark:text-white outline-none focus:ring-2 focus:ring-black dark:focus:ring-white"
                placeholder="John Doe"
                required
              />
            </div>

            <div className="w-full">
              <label className="text-sm text-black dark:text-white">
                Phone
              </label>
              <input
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full p-3 rounded-xl border border-black dark:border-white bg-transparent text-black dark:text-white outline-none focus:ring-2 focus:ring-black dark:focus:ring-white"
                placeholder="+91 7387152880 "
                required
              />
            </div>
          </>
        )}

        {/* STEP 2 */}
        {state === "register-step2" && (
          <>
            <div className="w-full">
              <label className="text-sm text-black dark:text-white">
                Email
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full p-3 rounded-xl border border-black dark:border-white bg-transparent text-black dark:text-white outline-none focus:ring-2 focus:ring-black dark:focus:ring-white"
                placeholder="yourmail@example.com"
                required
              />
            </div>

            <div className="w-full">
              <label className="text-sm text-black dark:text-white">
                Password
              </label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className="w-full p-3 rounded-xl border border-black dark:border-white bg-transparent text-black dark:text-white outline-none focus:ring-2 focus:ring-black dark:focus:ring-white"
                placeholder="••••••••"
                required
              />
            </div>
          </>
        )}

        {/* LOGIN FIELDS */}
        {state === "login" && (
          <>
            <div className="w-full">
              <label className="text-sm text-black dark:text-white">
                Email
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full p-3 rounded-xl border border-black dark:border-white bg-transparent text-black dark:text-white outline-none focus:ring-2 focus:ring-black dark:focus:ring-white"
                placeholder="yourmail@example.com"
                required
              />
            </div>

            <div className="w-full">
              <label className="text-sm text-black dark:text-white">
                Password
              </label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className="w-full p-3 rounded-xl border border-black dark:border-white bg-transparent text-black dark:text-white outline-none focus:ring-2 focus:ring-black dark:focus:ring-white"
                placeholder="••••••••"
                required
              />
            </div>
          </>
        )}

        {/* Navigation */}
        <div className="w-full flex justify-between items-center text-sm mt-2">
          {state === "register-step2" && (
            <button
              type="button"
              onClick={handlePrevStep}
              className="text-black dark:text-white hover:opacity-60"
            >
              ← Back
            </button>
          )}

          {state === "login" && (
            <p className="text-gray-600 dark:text-gray-400">
              New here?{" "}
              <button
                type="button"
                onClick={() => setState("register-step1")}
                className="text-black dark:text-white underline font-medium"
              >
                Create Account
              </button>
            </p>
          )}
        </div>

        {/* Action Buttons */}
        <div className="w-full mt-4">
          {state === "register-step1" && (
            <button
              type="button"
              onClick={handleNextStep}
              className="w-full py-3 border-2 border-black dark:border-white rounded-xl text-black dark:text-white font-semibold hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all"
            >
              Next →
            </button>
          )}

          {(state === "register-step2" || state === "login") && (
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 border-2 border-black dark:border-white rounded-xl text-black dark:text-white font-semibold hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all"
            >
              {loading
                ? "Processing..."
                : state === "register-step2"
                ? "Create Account"
                : "Sign In"}
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default Login;
