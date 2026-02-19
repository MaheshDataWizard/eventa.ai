import { createContext, useContext, useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";

export const AppContext = createContext();

export const AppContextProvider = ({ children }) => {
  const [cartItem, setCartItem] = useState([]);
  const [showPayment, setShowPayment] = useState(false);

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme) return savedTheme;
    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  });

  const [events, setEvents] = useState([]);
  const [eventsLoading, setEventsLoading] = useState(false);

  const navigate = useNavigate();
  const backendUrl =
    import.meta.env.VITE_BACKEND_URL || "http://localhost:5000";

  /* ---------------- AXIOS INTERCEPTOR ---------------- */
  useEffect(() => {
    const interceptor = axios.interceptors.request.use(
      (config) => {
        const token = localStorage.getItem("token");
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );

    return () => {
      axios.interceptors.request.eject(interceptor);
    };
  }, []);

  /* ---------------- THEME ---------------- */
  useEffect(() => {
    localStorage.setItem("theme", theme);
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  /* ---------------- AUTH CHECK ---------------- */
  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem("token");

      try {
        const { data } = await axios.get(
          `${backendUrl}/api/user/check-auth`,
          {
            withCredentials: true,
            // Header is automatically added by interceptor if token exists in localStorage
          }
        );

        if (data.success) {
          setUser(data.user);
        } else {
          setUser(null);
          if (token) localStorage.removeItem("token");
        }
      } catch (error) {
        setUser(null);
        // Only clear token if it was a 401 unauthorized
        if (error.response?.status === 401) {
          localStorage.removeItem("token");
        }
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, [backendUrl]);

  /* ---------------- EVENTS FETCH ---------------- */
  const fetchEvents = useCallback(async () => {
    try {
      setEventsLoading(true);
      const res = await axios.get(`${backendUrl}/api/events`, {
        withCredentials: true,
      });

      if (res.data.success) {
        setEvents(res.data.events);
      }
    } catch (err) {
      console.error("Events fetch failed", err);
      // Only toast error if not a 401 (silently handle auth errors during background fetch)
      if (err.response?.status !== 401) {
        toast.error("Failed to load events");
      }
    } finally {
      setEventsLoading(false);
    }
  }, [backendUrl]);

  useEffect(() => {
    if (user) {
      fetchEvents();
    }
  }, [user, fetchEvents]);

  /* ---------------- FIXED GLOBAL EVENT TOGGLE ---------------- */
  const toggleEventPrivacy = useCallback(async (eventId, currentIsPublic) => {
    try {
      // Optimistic update FIRST
      setEvents(prevEvents =>
        prevEvents.map(event =>
          (event._id || event.id) === eventId
            ? { ...event, isPublic: !currentIsPublic }
            : event
        )
      );

      setEventsLoading(true);

      const res = await axios.patch(
        `${backendUrl}/api/events/${eventId}/visibility`,
        { isPublic: !currentIsPublic },
        { withCredentials: true }
      );

      if (res.data.success) {
        toast.success(res.data.message || "Privacy updated successfully!");
        return true;
      } else {
        // Rollback on backend failure
        await fetchEvents();
        toast.error(res.data.message || "Failed to update privacy");
        return false;
      }
    } catch (error) {
      // Rollback on network error
      await fetchEvents();
      console.error("Toggle privacy failed:", error);
      toast.error(error.response?.data?.message || "Failed to update privacy. Please try again.");
      return false;
    } finally {
      setEventsLoading(false);
    }
  }, [backendUrl, fetchEvents]);

  const handleEventDelete = useCallback((deletedEventId) => {
    setEvents((prev) =>
      prev.filter((event) => (event._id || event.id) !== deletedEventId)
    );
  }, []);

  const createEvent = useCallback(async (eventData) => {
    try {
      setEventsLoading(true);

      const res = await axios.post(
        `${backendUrl}/api/events`,
        {
          ...eventData,
          eventDate: eventData.eventDate ? new Date(eventData.eventDate).toISOString() : null,
        },
        { withCredentials: true }
      );

      if (res.data.success) {
        // Optimistically add to events list
        const newEvent = res.data.event;
        setEvents(prev => [newEvent, ...prev]);

        toast.success(res.data.message || "Event created successfully!");
        return true;
      }
    } catch (error) {
      console.error("Create event error:", error);
      toast.error(error.response?.data?.message || "Failed to create event");
      return false;
    } finally {
      setEventsLoading(false);
    }
  }, [backendUrl]);

  const value = {
    user,
    setUser,
    loading,
    events,
    setEvents,
    eventsLoading,

    // 🌐 Global Event Actions
    fetchEvents,
    toggleEventPrivacy,
    handleEventDelete,
    createEvent,
    // app state
    cartItem,
    setCartItem,
    showPayment,
    setShowPayment,
    theme,
    setTheme,
    backendUrl,
    navigate,
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);

