import React from "react";
import Navbar from "../components/Navbar";
import { Toaster } from "react-hot-toast";
import Footer from "../components/Footer";
import ContactUs from "../components/ContactUs";
import { useAppContext } from "../context/AppContext";

const Home = () => {
  const { theme } = useAppContext();
  return (
    <>
      <div className="dark:bg-black relative">
        <Toaster />
        <Navbar />
        <ContactUs />
        <Footer theme={theme} />
      </div>
    </>
  );
};

export default Home;
