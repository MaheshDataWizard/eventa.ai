import { createContext, useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
export const AppContext = createContext();

export const AppContextProvider = ({ children }) => {
  const [cartItem, setCartItem] = useState([]);
  const [cartCount, setCartCount] = useState(null);
  const [showPayment, setShowPayment] = useState(false);
    const navigate = useNavigate();
  const value = {
    cartItem,
    setCartItem,
    setCartCount,
    cartCount,
    showPayment,
    setShowPayment,
    navigate
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useAppContext must be used within AppContextProvider");
  }
  return context;
};
