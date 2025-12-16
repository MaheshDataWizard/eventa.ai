// App.jsx
import React, { useContext } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AppContext } from "./context/AppContext";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Dashboard from "./pages/dashboard/Dashboard";
import Gallery from "./pages/Gallery";
import PaymentSuccess from "./pages/PaymentSuccess";
import { useAppContext } from "./context/AppContext";

const ProtectedRoute = ({ children }) => {
  const { user } = useAppContext();
  return user ? children : <Navigate to="/login" />;
};

const LoginRoute = ({ children }) => {
  const { user } = useAppContext();
  return user ? <Navigate to="/dashboard" /> : children;
};

const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<LoginRoute><Login /></LoginRoute>} />
        <Route path="/event/:shareCode" element={<Gallery />} />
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
