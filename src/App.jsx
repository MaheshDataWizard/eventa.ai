import { Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import Home from "./pages/Home";
import Dashboard from "./pages/dashboard/Dashboard";
import Gallery from "./pages/Gallery";
import PaymentSuccess from "./pages/dashboard/payments/PaymentSuccess";
import { useAppContext } from "./context/AppContext";
import FullPageLoader from "./components/FullPageLoader";

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAppContext();

  if (loading) {
    return <FullPageLoader />
  };

  return user ? children : <Navigate to="/" replace />;
};

const App = () => {
  return (
    <div>
      <Toaster
        position="top-center"
        containerStyle={{ top: "2rem" }}
        toastOptions={{ duration: 3000 }}
      />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/event/:shareCode" element={<Gallery />} />
        <Route path="/private/:shareCode" element={<Gallery />} />
        <Route path="/payment-success" element={<PaymentSuccess />} />

        {/* Protected */}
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