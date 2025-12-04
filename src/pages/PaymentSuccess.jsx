// pages/PaymentSuccess.jsx
import { useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { useAppContext } from "../context/AppContext";
import { downloadFileFromUrl } from "../utils/downloadFile";

const PaymentSuccess = () => {
  const [searchParams] = useSearchParams();
  const { cartItem } = useAppContext();
  const navigate = useNavigate();

  useEffect(() => {
    const merchantTransactionId = searchParams.get('txn');
    if (merchantTransactionId && cartItem.length > 0) {
      // ✅ Verify & download
      verifyAndDownload(merchantTransactionId);
    }
  }, []);

  const verifyAndDownload = async (txnId) => {
    try {
      const photoKeys = cartItem.map(photo => photo.key);
      const response = await fetch(
        `http://localhost:5000/api/payment/verify-payment?merchantTransactionId=${txnId}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ photoKeys })
        }
      );

      const { downloadUrls } = await response.json();
      
      // ✅ AUTO DOWNLOAD!
      downloadUrls.forEach(({ url, filename }) => {
        downloadFileFromUrl(url, filename);
      });

      setTimeout(() => navigate(-1), 3000);  // Back to gallery
    } catch (error) {
      console.error('Download failed:', error);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-green-50">
      <div className="text-center p-8 bg-white rounded-xl shadow-2xl">
        <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
          ✅
        </div>
        <h1 className="text-3xl font-bold text-green-600 mb-2">Payment Successful!</h1>
        <p className="text-lg text-gray-600 mb-6">Downloading your photos...</p>
      </div>
    </div>
  );
};

export default PaymentSuccess;
