import { useState, useEffect } from "react";
import axios from "axios";
import { useAppContext } from "../context/AppContext";

export const useEarningsData = () => {
  const { backendUrl, user } = useAppContext();
  const [totalEarnings, setTotalEarnings] = useState(0);
  const [loading, setLoading] = useState(true);
  const [paymentsData, setPaymentsData] = useState(0);

  useEffect(() => {
    if (!user) return;

    const fetchEarnings = async () => {
      try {
        setLoading(true);

        const { data } = await axios.get(
          `${backendUrl}/api/payment/earnings`,
          { withCredentials: true }
        );

        if (data.success) {
            setPaymentsData(data);
          setTotalEarnings(data.totalEarnings || 0);
        }
      } catch (error) {
        console.error("Earnings fetch failed:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchEarnings();
  }, [user, backendUrl]);

  return {
    totalEarnings,
    paymentsData,
    loading,
  };
};
