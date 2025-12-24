// pages/Login.jsx - Photographer Login / Signup (Compact & Clean)

import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import { useAppContext } from "../context/AppContext";

const initialForm = {
  name: "",
  email: "",
  phone: "",
  password: "",
};

const Login = () => {
  const navigate = useNavigate();
  const { backendUrl } = useAppContext();

  const [mode, setMode] = useState("login"); // login | signup
  const [formData, setFormData] = useState(initialForm);
  const [loading, setLoading] = useState(false);

  /* 🔄 Reset fields when mode changes */
  useEffect(() => {
    setFormData(initialForm);
  }, [mode]);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const url =
        mode === "signup"
          ? `${backendUrl}/api/user/register`
          : `${backendUrl}/api/user/login`;

      const payload =
        mode === "signup"
          ? { ...formData, role: "photographer" }
          : { email: formData.email, password: formData.password };

      const { data } = await axios.post(url, payload, {
        withCredentials: true,
      });

      if (data.success) {
        toast.success(
          mode === "signup"
            ? "Account created successfully 🎉"
            : "Welcome back 👋"
        );

        navigate("/dashboard");
        window.location.reload();
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white dark:bg-black px-4">
      {/* CARD */}
      <form
        onSubmit={handleSubmit}
        className="
          w-full max-w-sm
          p-6 sm:p-8
          rounded-3xl
          border border-black dark:border-white
          bg-white/90 dark:bg-black/70
          backdrop-blur-xl
          shadow-2xl
        "
      >
        {/* BACK → HOME */}
        <button
          type="button"
          onClick={() => navigate("/")}
          className="text-sm text-black dark:text-white opacity-70 hover:opacity-100 transition mb-4"
        >
          ← Back to Home
        </button>

        {/* TITLE */}
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold text-black dark:text-white">
            {mode === "login"
              ? "Photographer Login"
              : "Create Photographer Account"}
          </h1>
          <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
            {mode === "login"
              ? "Sign in to manage your events"
              : "Join our platform as a photographer"}
          </p>
        </div>

        {/* SIGNUP FIELDS */}
        {mode === "signup" && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <Input
                label="Full Name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="John Doe"
              />

              <Input
                label="Email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
              />
            </div>

            <Input
              label="Phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="+91 9876543210"
            />
          </>
        )}

        {/* LOGIN EMAIL */}
        {mode === "login" && (
          <Input
            label="Email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="you@example.com"
          />
        )}

        {/* PASSWORD */}
        <Input
          label="Password"
          name="password"
          type="password"
          value={formData.password}
          onChange={handleChange}
          placeholder="••••••••"
        />

        {/* ACTION BUTTON */}
        <button
          disabled={loading}
          type="submit"
          className="
            w-full mt-4 py-2.5
            rounded-xl font-semibold
            border-2 border-black dark:border-white
            text-black dark:text-white
            hover:bg-black hover:text-white
            dark:hover:bg-white dark:hover:text-black
            transition-all
          "
        >
          {loading
            ? "Please wait..."
            : mode === "login"
            ? "Sign In"
            : "Create Account"}
        </button>

        {/* MODE SWITCH */}
        <p className="text-center text-xs text-gray-600 dark:text-gray-400 mt-4">
          {mode === "login" ? "New here?" : "Already have an account?"}{" "}
          <button
            type="button"
            onClick={() => setMode(mode === "login" ? "signup" : "login")}
            className="text-black dark:text-white underline font-medium"
          >
            {mode === "login" ? "Create Account" : "Sign In"}
          </button>
        </p>
      </form>
    </div>
  );
};

/* 🔹 Reusable Input */
const Input = ({ label, ...props }) => (
  <div className="mb-3">
    <label className="text-xs text-black dark:text-white">{label}</label>
    <input
      {...props}
      required
      className="
        w-full mt-1 p-2.5
        rounded-xl
        border border-black dark:border-white
        bg-transparent
        text-black dark:text-white
        outline-none
        focus:ring-2 focus:ring-black dark:focus:ring-white
      "
    />
  </div>
);

export default Login;
