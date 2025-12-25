import { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { PHOTO_PRICE } from "../constants/gallery.js";

export const usePayment = (selectedPhotos, shareCode, backendUrl) => {
  const [isPaying, setIsPaying] = useState(false);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState("phonepe");
  const [paymentStatus, setPaymentStatus] = useState(null);
  const navigate = useNavigate();

  const totalAmount = selectedPhotos.length * PHOTO_PRICE;

  const handlePayment = async () => {
    if (!selectedPhotos.length) return toast.error("Select photos first");

    try {
      setIsPaying(true);
      setPaymentStatus("pending");

      const { data } = await axios.post(
        `${backendUrl}/api/payment/create-order`,
        {
          amount: totalAmount,
          photoKeys: selectedPhotos.map((p) => p.key),
          eventShareCode: shareCode,
          paymentMethod: selectedPaymentMethod,
        },
        { withCredentials: true }
      );

      if (data.success) {
        let upiUrl;
        if (selectedPaymentMethod === "phonepe") {
          upiUrl = `phonepe://pay?pa=${data.payment.upiId}&pn=${
            data.payment.photographerName
          }&am=${totalAmount}&cu=INR&tn=Payment%20for%20${encodeURIComponent(
            data.payment.eventName
          )}%20photos`;
        } else if (selectedPaymentMethod === "gpay") {
          upiUrl = `tez://upi/pay?pa=${data.payment.upiId}&pn=${
            data.payment.photographerName
          }&am=${totalAmount}&cu=INR&tn=Payment%20for%20${encodeURIComponent(
            data.payment.eventName
          )}%20photos`;
        }

        window.location.href = upiUrl;
        pollPaymentStatus(data.payment.merchantTransactionId);
      }
    } catch (error) {
      setPaymentStatus("failed");
      toast.error("Payment failed to initiate");
    } finally {
      setIsPaying(false);
    }
  };

  const pollPaymentStatus = async (merchantTransactionId) => {
    const pollInterval = setInterval(async () => {
      try {
        const { data } = await axios.get(
          `${backendUrl}/api/payment/status/${merchantTransactionId}`,
          { withCredentials: true }
        );

        if (data.success) {
          if (data.paymentStatus === "COMPLETED") {
            setPaymentStatus("success");
            setIsPaying(false);
            clearInterval(pollInterval);
            toast.success("Payment successful! Downloading photos...");

            data.downloadUrls.forEach((download, index) => {
              setTimeout(() => {
                const link = document.createElement("a");
                link.href = download.url;
                link.download = `photo_${index + 1}.jpg`;
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
              }, index * 500);
            });
          } else if (data.paymentStatus === "FAILED") {
            setPaymentStatus("failed");
            setIsPaying(false);
            clearInterval(pollInterval);
            toast.error("Payment failed");
            setTimeout(() => navigate(`/event/${shareCode}`), 2000);
          }
        }
      } catch (error) {
        // Continue polling
      }
    }, 3000);

    setTimeout(() => {
      clearInterval(pollInterval);
      if (paymentStatus === "pending") {
        setPaymentStatus("failed");
        setIsPaying(false);
        toast.error("Payment verification timeout");
      }
    }, 300000);
  };

  return {
    isPaying,
    selectedPaymentMethod,
    setSelectedPaymentMethod,
    paymentStatus,
    totalAmount,
    handlePayment,
  };
};

