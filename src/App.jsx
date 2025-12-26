// App.jsx
import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Dashboard from "./pages/dashboard/Dashboard";
import Gallery from "./pages/Gallery";
import PaymentSuccess from "./pages/PaymentSuccess";
import { useAppContext } from "./context/AppContext";

const ProtectedRoute = ({ children }) => {
  const { user } = useAppContext();
  return user ? children : <Navigate to="/" />;
};

const LoginRoute = ({ children }) => {
  const { user } = useAppContext();
  return user ? <Navigate to="/dashboard" /> : children;
};

const App = () => {
  return (
    <div>
      <Toaster
        position="top-center"
        containerStyle={{
          top: "2rem",
        }}
        toastOptions={{
          duration: 3000,
        }}
      />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/login"
          element={
            <LoginRoute>
              <Login />
            </LoginRoute>
          }
        />
        {/* Login route redirects to home with modal - keeping for backward compatibility */}
        <Route path="/event/:shareCode" element={<Gallery />} />
        <Route path="/private/:shareCode" element={<Gallery />} />
        <Route path="/payment/success" element={<PaymentSuccess />} />

        {/* ✅ Photographer Protected Routes */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
      </Routes>
    </div>
  );
};

export default App;
