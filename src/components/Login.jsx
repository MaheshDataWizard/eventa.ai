import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import ThemeToggleBtn from "./ThemeToggleBtn";
import axios from "axios";
const Login = () => {
  const navigate = useNavigate();

  const [state, setState] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");

  //------------------------------------
  // HANDLE LOGIN / REGISTER SUBMIT
  //------------------------------------
  const onSubmitHandler = async (e) => {
    e.preventDefault();

    try {
      let response;

      if (state === "register") {
        response = await axios.post("http://localhost:5000/api/user/register", {
          name,
          email,
          password,
        });
      } else {
        response = await axios.post("http://localhost:5000/api/user/login", {
          email,
          password,
        });
      }

      if (response.data.success) {
        navigate("/dashboard");
      } else {
        alert(response.data.message || "Something went wrong");
      }
    } catch (error) {
      alert(error.response?.data?.message || error.message);
    }
  };

  //------------------------------------
  // APPLY THEME
  //------------------------------------
  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-start bg-white dark:bg-gray-900 transition-colors duration-300 pt-12">
      {/* TOP BAR */}
      <div className="w-full flex justify-between items-center px-6">
        <button
          onClick={() => navigate(-1)}
          className="text-gray-700 dark:text-gray-300 hover:text-indigo-500 
          transition-colors text-sm flex items-center gap-2"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="1.5"
            stroke="currentColor"
            className="w-5 h-5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15.75 19.5L8.25 12l7.5-7.5"
            />
          </svg>
          Back
        </button>

        <ThemeToggleBtn theme={theme} setTheme={setTheme} />
      </div>

      {/* FORM CARD */}
      <form
        onSubmit={onSubmitHandler}
        className="
          flex flex-col gap-5 mx-auto mt-10 items-start 
          p-8 py-10 w-80 sm:w-[380px] rounded-2xl shadow-lg
          border border-gray-300 dark:border-gray-700
          bg-white/60 dark:bg-gray-800/60 backdrop-blur-xl
          transition-colors duration-300
        "
      >
        <p className="text-3xl font-semibold m-auto text-gray-900 dark:text-white">
          <span className="text-indigo-500">
            {state === "login" ? "User" : "New"}
          </span>{" "}
          {state === "login" ? "Login" : "Account"}
        </p>

        {state === "register" && (
          <div className="w-full">
            <p className="text-gray-700 dark:text-gray-300">Name</p>
            <input
              onChange={(e) => setName(e.target.value)}
              value={name}
              placeholder="Enter your name"
              className="border border-gray-300 dark:border-gray-600 
              bg-white dark:bg-gray-700 
              text-gray-900 dark:text-gray-100 
              rounded w-full p-2 mt-1 outline-indigo-500 transition-all"
              type="text"
              required
            />
          </div>
        )}

        <div className="w-full">
          <p className="text-gray-700 dark:text-gray-300">Email</p>
          <input
            onChange={(e) => setEmail(e.target.value)}
            value={email}
            placeholder="Enter your email"
            className="border border-gray-300 dark:border-gray-600 
            bg-white dark:bg-gray-700 
            text-gray-900 dark:text-gray-100 
            rounded w-full p-2 mt-1 outline-indigo-500 transition-all"
            type="email"
            required
          />
        </div>

        <div className="w-full">
          <p className="text-gray-700 dark:text-gray-300">Password</p>
          <input
            onChange={(e) => setPassword(e.target.value)}
            value={password}
            placeholder="Enter your password"
            className="border border-gray-300 dark:border-gray-600 
            bg-white dark:bg-gray-700 
            text-gray-900 dark:text-gray-100 
            rounded w-full p-2 mt-1 outline-indigo-500 transition-all"
            type="password"
            required
          />
        </div>

        {/* SWITCH BETWEEN LOGIN/REGISTER */}
        {state === "register" ? (
          <p className="text-gray-700 dark:text-gray-300 text-sm">
            Already have an account?{" "}
            <span
              onClick={() => setState("login")}
              className="text-indigo-500 cursor-pointer hover:underline"
            >
              Click here
            </span>
          </p>
        ) : (
          <p className="text-gray-700 dark:text-gray-300 text-sm">
            Create a new account?{" "}
            <span
              onClick={() => setState("register")}
              className="text-indigo-500 cursor-pointer hover:underline"
            >
              Sign up
            </span>
          </p>
        )}

        {/* SUBMIT BUTTON */}
        <button
          type="submit"
          className="bg-indigo-500 hover:bg-indigo-600 transition-all 
          text-white w-full py-2 rounded-md cursor-pointer text-sm font-medium"
        >
          {state === "register" ? "Create Account" : "Login"}
        </button>
      </form>
    </div>
  );
};

export default Login;