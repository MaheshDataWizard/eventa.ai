// import React, { useState } from "react";
// import Title from "./Title";
// import assets from "../assets/assets";
// import toast from "react-hot-toast";
// import { motion } from "motion/react";
// import Navbar from "./Navbar";

import { useState } from "react";

// const Login = ({ onLogin }) => {
//   const [username, setUsername] = useState("");
//   const [email, setEmail] = useState("");

//   const onSubmit = (e) => {
//     e.preventDefault();

//     if (!username || !email) {
//       toast.error("Please fill out all fields");
//       return;
//     }

//     // Mock validation (you can replace this with API)
//     if (email.includes("@")) {
//       toast.success("Login successful!");
//       onLogin?.({ username, email });
//     } else {
//       toast.error("Invalid email!");
//     }
//   };

//   return (
//     <motion.div
//       initial="hidden"
//       whileInView="visible"
//       viewport={{ once: true }}
//       transition={{ staggerChildren: 0.2 }}
//       className="flex flex-col items-center gap-7 px-4 sm:px-12 lg:px-24 xl:px-40 pt-30 text-gray-700 dark:text-white"
//     >
      
//       <motion.form
//         initial={{ opacity: 0, y: 30 }}
//         whileInView={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.5, delay: 0.5 }}
//         viewport={{ once: true }}
//         onSubmit={onSubmit}
//         className="flex flex-col sm:gap-5 max-w-sm w-full"
//       >
//         {/* Username */}
//         <div className="flex flex-col rounded-md gap-4 p-5 bo border-2 border:black dark:border-amber-50 ">
//           <Title
//             title="Login"
//             desc="Access your account to continue where you left off."
//           />
//           <div>
//             <p className="mb-2 text-sm font-medium">Your Email</p>
//             <div className="flex pl-3 rounded-lg border border-gray-300 dark:border-gray-600">
//               <img src={assets.person_icon} alt="" />
//               <input
//                 type="text"
//                 name="name"
//                 onChange={(e) => setUsername(e.target.value)}
//                 value={username}
//                 placeholder="Enter your email"
//                 required
//                 className="w-full text-sm p-3 outline-none"
//               />
//             </div>
//           </div>

//           {/* Email */}
//           <div>
//             <p className="mb-2 text-sm font-medium">password</p>
//             <div className="flex pl-3 rounded-lg border border-gray-300 dark:border-gray-600">
//               <input
//                 type="email"
//                 name="email"
//                 onChange={(e) => setEmail(e.target.value)}
//                 value={email}
//                 placeholder="Enter your password"
//                 required
//                 className="w-full text-sm p-3 outline-none"
//               />
//             </div>
//           </div>

//           {/* Submit */}
//           <button
//             type="submit"
//             className="w-max flex gap-2 bg-primary text-white text-sm rounded-full px-10 py-3 hover:scale-103 transition-all"
//           >
//             Login <img src={assets.arrow_icon} className="w-4" alt="" />
//           </button>
//         </div>
//       </motion.form>
//     </motion.div>
//   );
// };

// export default Login;


const Login = () => {
    const [state, setState] = useState("login");
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    return (
        <form className="flex flex-col gap-4 mx-auto h-full mt-[10%]  items-start p-8 py-12 w-80 sm:w-[352px] text-white rounded-lg shadow-xl border border-gray-200 bg-black ">
            <p className="text-2xl font-medium m-auto">
                <span className="text-indigo-500">User</span> {state === "login" ? "Login" : "Sign Up"}
            </p>
            {state === "register" && (
                <div className="w-full">
                    <p>Name</p>
                    <input onChange={(e) => setName(e.target.value)} value={name} placeholder="type here" className="border border-gray-200 rounded w-full p-2 mt-1 outline-indigo-500" type="text" required />
                </div>
            )}
            <div className="w-full ">
                <p>Email</p>
                <input onChange={(e) => setEmail(e.target.value)} value={email} placeholder="type here" className="border border-gray-200 rounded w-full p-2 mt-1 outline-indigo-500" type="email" required />
            </div>
            <div className="w-full ">
                <p>Password</p>
                <input onChange={(e) => setPassword(e.target.value)} value={password} placeholder="type here" className="border border-gray-200 rounded w-full p-2 mt-1 outline-indigo-500" type="password" required />
            </div>
            {state === "register" ? (
                <p>
                    Already have account? <span onClick={() => setState("login")} className="text-indigo-500 cursor-pointer">click here</span>
                </p>
            ) : (
                <p>
                    Create an account? <span onClick={() => setState("register")} className="text-indigo-500 cursor-pointer">click here</span>
                </p>
            )}
            <button className="bg-indigo-500 hover:bg-indigo-600 transition-all text-white w-full py-2 rounded-md cursor-pointer">
                {state === "register" ? "Create Account" : "Login"}
            </button>
        </form>
    );
};

export default Login