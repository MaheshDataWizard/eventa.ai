import { api } from '../lib/api';
import { useState, useCallback } from 'react';
import toast from 'react-hot-toast';
import { api } from '../lib/api';

export const useDeleteProfile = (logout) => {
  const [deleteStep, setDeleteStep] = useState('closed');
  const [deleteOtp, setDeleteOtp] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const sendDeleteOTP = useCallback(async () => {
    setIsLoading(true);
  
    try {
      await api.post('/api/user/delete-otp', {}, {
        withCredentials: true 
      });
      toast.success("✅ Delete OTP sent to your email");
      setDeleteStep('otp');
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to send OTP");
    } finally {
      setIsLoading(false);
    }
  }, []);

  const verifyDeleteOTP = useCallback(async () => {
    if (deleteOtp.length !== 6) {
      toast.error("❌ Please enter 6-digit OTP");
      return;
    }

    setIsLoading(true);
    try {
      await api.post('/api/user/verify-delete-otp', { otp: deleteOtp }, {
        withCredentials: true
      });
      toast.success("👋 Profile deleted successfully");
      setTimeout(() => {
        logout();
        setDeleteStep('closed'); // Reset state
      }, 1500);
    } catch (error) {
      toast.error(error.response?.data?.message || "Invalid or expired OTP");
    } finally {
      setIsLoading(false);
    }
  }, [deleteOtp, logout]);

  const openDeleteModal = useCallback(() => setDeleteStep('warning'), []);
  const closeDeleteModal = useCallback(() => {
    setDeleteStep('closed');
    setDeleteOtp('');
  }, []);

  return {
    deleteStep, 
    deleteOtp, 
    setDeleteOtp, 
    isLoading,
    sendDeleteOTP, 
    verifyDeleteOTP, 
    openDeleteModal, 
    closeDeleteModal
  };
};
