import { Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { lazy, Suspense } from "react";
import { useAppContext } from "./context/AppContext";
import FullPageLoader from "./components/FullPageLoader";

/* Lazy-loaded pages */
const Home = lazy(() => import("./pages/Home"));
const Dashboard = lazy(() => import("./pages/dashboard/Dashboard"));
const Gallery = lazy(() => import("./pages/Gallery"));
const PaymentSuccess = lazy(() =>
  import("./pages/dashboard/payments/PaymentSuccess")
);
const AllEventsPage = lazy(() => import("./pages/dashboard/events/AllEventsPage"));

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAppContext();

  if (loading) return <FullPageLoader />;

  return user ? children : <Navigate to="/" replace />;
};

const App = () => {
  return (
    <>
      <Toaster
        position="top-center"
        containerStyle={{ top: "2rem" }}
        toastOptions={{ duration: 3000 }}
      />

      {/* Suspense wraps only routes */}
      <Suspense fallback={<FullPageLoader />}>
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
          <Route
            path="/dashboard/all-events"
            element={
              <ProtectedRoute>
                <AllEventsPage />
              </ProtectedRoute>
            }
          />
        </Routes>
      </Suspense>
    </>
  );
};

export default App;
