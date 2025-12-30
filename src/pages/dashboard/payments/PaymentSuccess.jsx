import React, { useEffect, useState } from "react";
import axios from "axios";
import { useSearchParams, useNavigate } from "react-router-dom";
import { useAppContext } from "../../../context/AppContext";

const PaymentSuccess = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [downloadUrls, setDownloadUrls] = useState([]);
  const [status, setStatus] = useState("Verifying payment...");
  const [loading, setLoading] = useState(true);
  const { backendUrl } = useAppContext();

  useEffect(() => {
    const eventShareCode = sessionStorage.getItem("paymentEventShareCode");
    const txn = searchParams.get("txn");
    if (!txn) {
      setStatus("❌ Invalid payment reference");
      setLoading(false);
      return;
    }

    const redirectToEvent = () => {
      if (eventShareCode) {
        navigate(`/event/${eventShareCode}`, { replace: true });
      } else {
        navigate("/", { replace: true });
      }
    };

    let attempts = 0;
    const maxAttempts = 5;

    const verify = async () => {
      attempts++;

      try {
        // 1️⃣ Check payment status
        const statusRes = await axios.get(
          `${backendUrl}/api/payment/status/${txn}`
        );

        const paymentStatus = statusRes.data.status;

        if (paymentStatus === "COMPLETED") {
          // 2️⃣ Now fetch download URLs
          const downloadRes = await axios.get(
            `${backendUrl}/api/download/after-payment?merchantTransactionId=${txn}`
          );

          setDownloadUrls(downloadRes.data.urls);
          setStatus("✅ Payment successful!");
          setLoading(false);
          redirectToEvent();
          return;
        }

        if (paymentStatus === "FAILED") {
          setStatus("❌ Payment failed");
          setLoading(false);

          // Redirect back to event after 3s
          redirectToEvent();
          return;
        }

        // paymentStatus === PENDING
        if (attempts < maxAttempts) {
          setTimeout(verify, 3000);
        } else {
          setStatus("⏳ Payment verification timed out");
          setLoading(false);
          redirectToEvent();
        }
      } catch (err) {
        setStatus("❌ Unable to verify payment");
        setLoading(false);
        redirectToEvent();
      }
    };

    verify();
  }, []);

  const handleDownloadAll = () => {
    if (!downloadUrls.length) return;

    downloadUrls.forEach((file) => {
      const link = document.createElement("a");
      link.href = file.url;
      link.download = file.key?.split("/").pop() || "download";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-green-50 to-blue-50">
        <div className="text-center p-8">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-lg text-gray-600">{status}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-green-50 to-blue-50 py-12 px-6">
      <div className="max-w-2xl mx-auto bg-white rounded-3xl shadow-2xl p-8 text-center">
        <div className="mb-8">
          <div className="w-20 h-20 bg-linear-to-br from-green-100 to-green-200 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
            {status.includes("✅") ? (
              <span className="text-3xl">✅</span>
            ) : status.includes("❌") ? (
              <span className="text-3xl">❌</span>
            ) : (
              <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-primary"></div>
            )}
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{status}</h1>
          {searchParams.get("txn") && (
            <p className="text-sm text-gray-500">
              Transaction: {searchParams.get("txn")}
            </p>
          )}
        </div>

        {downloadUrls.length > 0 && (
          <div className="space-y-4 mb-8">
            <h2 className="text-xl font-semibold text-gray-900">
              Your Downloads ({downloadUrls.length} files):
            </h2>
            <div className="grid gap-3 max-h-96 overflow-y-auto bg-gray-50 p-4 rounded-2xl">
              {downloadUrls.map((file, index) => (
                <a
                  key={file.key || index}
                  href={file.url}
                  download
                  className="flex items-center justify-between p-4 border border-gray-200 rounded-xl hover:bg-white hover:shadow-md transition-all group bg-linear-to-r from-gray-50 to-white"
                >
                  <span className="text-sm font-medium truncate flex-1">
                    {file.key?.split("/").pop() || `Photo ${index + 1}`}
                  </span>
                  <svg
                    className="w-5 h-5 text-green-600 group-hover:translate-x-1 transition-transform ml-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 10l-5.5 5.5m0 0L12 21l5.5-5.5m-5.5 5.5V7"
                    />
                  </svg>
                </a>
              ))}
            </div>
            <button
              onClick={handleDownloadAll}
              className="w-full bg-linear-to-r from-green-600 to-green-700 text-white py-4 px-6 rounded-2xl font-semibold hover:from-green-700 hover:to-green-800 transition-all shadow-xl hover:shadow-2xl transform hover:-translate-y-0.5"
            >
              🎁 Download All Photos
            </button>
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6 border-t border-gray-100">
          <button
            onClick={() => navigate(-1)}
            className="px-8 py-3 border border-gray-300 rounded-xl hover:bg-gray-50 transition-all font-medium"
          >
            ← Go Back
          </button>
          <button
            onClick={() => navigate("/")}
            className="px-8 py-3 bg-linear-to-r from-gray-900 to-gray-800 text-white rounded-xl hover:from-gray-800 hover:to-gray-700 transition-all font-semibold shadow-lg"
          >
            New Gallery
          </button>
        </div>
      </div>
    </div>
  );
};

export default PaymentSuccess;
