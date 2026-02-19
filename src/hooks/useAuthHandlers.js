import { useCallback } from "react";
import axios from "axios";
import toast from "react-hot-toast";

export const useAuthHandlers = ({
  backendUrl,
  formData,
  setFormData,
  setUser,
  navigate,
  onClose,
  setMode,
  setLoginMethod,
  loading,
  setLoading,
}) => {
  const setLoadingState = useCallback(
    (isLoading) => setLoading(isLoading),
    [setLoading]
  );

  /* ---------------- LOGIN OTP ---------------- */
  const handleSendOTP = useCallback(async () => {
    if (!formData.email) {
      return toast.error("Please enter your email");
    }

    setLoadingState(true);
    try {
      const { data } = await axios.post(
        `${backendUrl}/api/user/send-login-otp`,
        { email: formData.email },
        { withCredentials: true }
      );

      if (data.success) {
        toast.success("OTP sent to your email!");
        setMode("otp");
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to send OTP");
    } finally {
      setLoadingState(false);
    }
  }, [backendUrl, formData.email, setMode, setLoadingState]);

  const handleVerifyOTP = useCallback(
    async (e) => {
      e.preventDefault();
      if (!formData.otp) {
        return toast.error("Please enter OTP");
      }

      setLoadingState(true);
      try {
        const { data } = await axios.post(
          `${backendUrl}/api/user/verify-login-otp`,
          { email: formData.email, otp: formData.otp },
          { withCredentials: true }
        );

        if (data.success) {
          toast.success("Login successful!");
          localStorage.setItem("token", data.token); // ✅ Store token
          setUser(data.user);
          onClose();
          navigate("/dashboard", { replace: true });
        }
      } catch (error) {
        toast.error(error.response?.data?.message || "Invalid OTP");
      } finally {
        setLoadingState(false);
      }
    },
    [
      backendUrl,
      formData.email,
      formData.otp,
      setUser,
      onClose,
      navigate,
      setLoadingState,
    ]
  );

  /* ---------------- PASSWORD LOGIN ---------------- */
  const handlePasswordLogin = useCallback(
    async (e) => {
      e.preventDefault();
      if (!formData.email || !formData.password) {
        return toast.error("Please enter email and password");
      }

      setLoadingState(true);
      try {
        const { data } = await axios.post(
          `${backendUrl}/api/user/login`,
          {
            email: formData.email,
            password: formData.password,
          },
          { withCredentials: true }
        );

        if (data.success) {
          toast.success("Login successful!");
          localStorage.setItem("token", data.token); // ✅ Store token
          setUser(data.user);
          onClose();
          navigate("/dashboard", { replace: true });
        }
      } catch (error) {
        toast.error(error.response?.data?.message || "Login failed");
      } finally {
        setLoadingState(false);
      }
    },
    [
      backendUrl,
      formData.email,
      formData.password,
      setUser,
      onClose,
      navigate,
      setLoadingState,
    ]
  );

  /* ---------------- SIGNUP ---------------- */
  const handleSignup = useCallback(
    async (e) => {
      e.preventDefault();
      setLoadingState(true);

      try {
        const { data } = await axios.post(
          `${backendUrl}/api/user/register`,
          { ...formData, role: "photographer" },
          { withCredentials: true }
        );

        if (data.success) {
          toast.success("Account created successfully!");
          localStorage.setItem("token", data.token); // ✅ Store token
          setUser(data.user);
          onClose();
          navigate("/dashboard", { replace: true });
        }
      } catch (error) {
        toast.error(error.response?.data?.message || "Signup failed");
      } finally {
        setLoadingState(false);
      }
    },
    [
      backendUrl,
      formData,
      setUser,
      onClose,
      navigate,
      setLoadingState,
    ]
  );

  /* ---------------- FORGOT PASSWORD ---------------- */
  const handleSendForgotPasswordOTP = useCallback(async () => {
    if (!formData.email) {
      return toast.error("Please enter your email");
    }

    setLoadingState(true);
    try {
      const { data } = await axios.post(
        `${backendUrl}/api/user/send-forgot-password-otp`,
        { email: formData.email },
        { withCredentials: true }
      );

      if (data.success) {
        toast.success("OTP sent to your email!");
        setMode("reset-password");
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to send OTP");
    } finally {
      setLoadingState(false);
    }
  }, [backendUrl, formData.email, setMode, setLoadingState]);

  const handleResetPassword = useCallback(
    async (e) => {
      e.preventDefault();

      if (formData.newPassword !== formData.confirmPassword) {
        return toast.error("Passwords do not match");
      }
      if (formData.newPassword.length < 6) {
        return toast.error("Password must be at least 6 characters");
      }

      setLoadingState(true);
      try {
        const { data } = await axios.post(
          `${backendUrl}/api/user/reset-password`,
          {
            email: formData.email,
            otp: formData.otp,
            newPassword: formData.newPassword,
          },
          { withCredentials: true }
        );

        if (data.success) {
          toast.success("Password reset successful! Please login.");
          setMode("login");
          setLoginMethod("password");
          setFormData({
            ...formData,
            otp: "",
            newPassword: "",
            confirmPassword: "",
            password: "",
          });
        }
      } catch (error) {
        toast.error(error.response?.data?.message || "Failed to reset password");
      } finally {
        setLoadingState(false);
      }
    },
    [
      backendUrl,
      formData,
      setMode,
      setLoginMethod,
      setFormData,
      setLoadingState,
    ]
  );

  /* ---------------- SIGNUP OTP ---------------- */
  const handleSendSignupOTP = useCallback(
    async (e) => {
      if (e?.preventDefault) e.preventDefault();

      if (!formData.email) {
        return toast.error("Please enter your email");
      }

      setLoadingState(true);
      try {
        const { data } = await axios.post(
          `${backendUrl}/api/user/send-signup-otp`,
          { email: formData.email },
          { withCredentials: true }
        );

        if (data.success) {
          toast.success("OTP sent to your email!");
        }
      } catch (error) {
        toast.error(error.response?.data?.message || "Failed to send OTP");
      } finally {
        setLoadingState(false);
      }
    },
    [backendUrl, formData.email, setLoadingState]
  );

  const handleVerifySignupOTP = useCallback(
    async (e) => {
      e.preventDefault();
      if (!formData.otp) {
        return toast.error("Please enter OTP");
      }

      setLoadingState(true);
      try {
        const { data } = await axios.post(
          `${backendUrl}/api/user/verify-signup-otp`,
          {
            name: formData.name,
            email: formData.email,
            phone: formData.phone,
            password: formData.password,
            role: "photographer",
            otp: formData.otp,
          },
          { withCredentials: true }
        );

        if (data.success) {
          toast.success("Account created successfully!");
          localStorage.setItem("token", data.token); // ✅ Store token
          setUser(data.user);
          onClose();
          navigate("/dashboard", { replace: true });
        }
      } catch (error) {
        toast.error(error.response?.data?.message || "Invalid OTP");
      } finally {
        setLoadingState(false);
      }
    },
    [
      backendUrl,
      formData,
      setUser,
      onClose,
      navigate,
      setLoadingState,
    ]
  );

  return {
    loading,
    handleSendSignupOTP,
    handleVerifySignupOTP,
    handleSendOTP,
    handleVerifyOTP,
    handlePasswordLogin,
    handleSignup,
    handleSendForgotPasswordOTP,
    handleResetPassword,
  };
};
