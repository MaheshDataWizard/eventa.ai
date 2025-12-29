// PaymentSuccess.jsx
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
    const verifyPayment = async () => {
      const txn = searchParams.get("txn");
      const storedKeys = JSON.parse(sessionStorage.getItem("selectedPhotoKeys") || "[]");

      if (storedKeys.length === 0) {
        setStatus("No photos selected");
        setLoading(false);
        return;
      }

      if (!txn) {
        // Assume Google Pay - no verification, provide downloads
        setStatus("Payment completed via Google Pay");
        // Fetch download URLs directly
        try {
          const { data } = await axios.post(
            `${backendUrl}/api/download/bulk`,
            { photoKeys: storedKeys },
            { withCredentials: true }
          );
          if (data.success) {
            setDownloadUrls(data.downloadUrls);
          } else {
            setStatus("Failed to get download links");
          }
        } catch (err) {
          setStatus("Error fetching downloads");
        }
        setLoading(false);
        sessionStorage.removeItem("selectedPhotoKeys");
        return;
      }

      // PhonePe verification
      try {
        const { data } = await axios.post(
          `${backendUrl}/api/payment/verify-payment?merchantTransactionId=${txn}`,
          { photoKeys: storedKeys },
          { withCredentials: true }
        );

        if (data.success) {
          setDownloadUrls(data.downloadUrls);
          setStatus("✅ Payment successful!");
          sessionStorage.removeItem("selectedPhotoKeys");
        } else {
          setStatus(`❌ Payment failed: ${data.message || "Unknown error"}`);
        }
      } catch (err) {
        console.error(err);
        setStatus("❌ Verification failed");
      } finally {
        setLoading(false);
      }
    };

    verifyPayment();
  }, [searchParams]);

    

  const handleDownloadAll = () => {
    downloadUrls.forEach((file) => {
      const link = document.createElement("a");
      link.href = file.url;
      link.download = file.key.split("/").pop();
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p>Verifying your payment...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-green-50 to-blue-50 py-12 px-6">
      <div className="max-w-2xl mx-auto bg-white rounded-3xl shadow-2xl p-8 text-center">
        <div className="mb-8">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            {status.includes("✅") ? "✅" : status.includes("❌") ? "❌" : "⏳"}
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{status}</h1>
        </div>

        {downloadUrls.length > 0 && (
          <div className="space-y-4 mb-8">
            <h2 className="text-xl font-semibold text-gray-900">Your Downloads:</h2>
            <div className="grid gap-3 max-h-96 overflow-y-auto">
              {downloadUrls.map((file) => (
                <a
                  key={file.key}
                  href={file.url}
                  download
                  className="flex items-center justify-between p-4 border rounded-xl hover:bg-gray-50 transition-all group"
                >
                  <span className="text-sm font-medium truncate flex-1">{file.key.split("/").pop()}</span>
                  <svg className="w-5 h-5 text-green-600 group-hover:translate-x-1 transition-transform ml-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10l-5.5 5.5m0 0L12 21l5.5-5.5m-5.5 5.5V7" />
                  </svg>
                </a>
              ))}
            </div>
            <button
              onClick={handleDownloadAll}
              className="w-full bg-primary text-white py-3 px-6 rounded-xl font-semibold hover:bg-opacity-90 transition-all shadow-lg"
            >
              Download All Photos
            </button>
          </div>
        )}

        <div className="flex gap-4 justify-center pt-6 border-t">
          <button
            onClick={() => navigate(-1)}
            className="px-6 py-2 border border-gray-300 rounded-xl hover:bg-gray-50 transition-all"
          >
            ← Back
          </button>
          <button
            onClick={() => navigate("/")}
            className="px-6 py-2 bg-gray-900 text-white rounded-xl hover:bg-gray-800 transition-all"
          >
            New Gallery
          </button>
        </div>
      </div>
    </div>
  );
};

export default PaymentSuccess;
