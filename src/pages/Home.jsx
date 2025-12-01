import React, { useEffect, useRef, useState } from "react";
import Navbar from "../components/Navbar";
import { Toaster } from "react-hot-toast";
import ContactUs from "../components/ContactUs";
import Footer from "../components/Footer";
import Gallery from "../components/Gallery";
import PhotoGallery from "../components/PhotoGallery";

const App = () => {
  const dotRef = useRef(null);
  const outlineRef = useRef(null);

  const mouse = useRef({ x: 0, y: 0 });
  const position = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
    };

    document.addEventListener("mousemove", handleMouseMove);

    const animate = () => {
      // Smooth follow for outline
      position.current.x += (mouse.current.x - position.current.x) * 0.1;
      position.current.y += (mouse.current.y - position.current.y) * 0.1;

      if (dotRef.current && outlineRef.current) {
        // Dot follows mouse instantly
        dotRef.current.style.transform = `translate3d(${
          mouse.current.x - 6
        }px, ${mouse.current.y - 6}px, 0)`;
        // Outline lags behind (smooth follow)
        outlineRef.current.style.transform = `translate3d(${
          position.current.x - 20
        }px, ${position.current.y - 20}px, 0)`;
      }

      requestAnimationFrame(animate);
    };
    animate();

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  const [theme, setTheme] = useState(
    localStorage.getItem("theme") ? localStorage.getItem("theme") : "light"
  );
  return (
    <>
      <div className="dark:bg-black relative">
        <Toaster />
        <Navbar theme={theme} setTheme={setTheme} />
        <Gallery />
        {/* <PhotoGallery /> */}
        <ContactUs />
        <Footer theme={theme} />

        {/* Custom cursor Ring */}
        <div
          ref={outlineRef}
          className="fixed top-0 left-0 size-10 rounded-full border border-primary pointer-events-none z-[9999]"
          style={{ transition: "transform 0.1s ease-out" }}
        ></div>

        {/* Custom Cursor Dot */}
        <div
          ref={dotRef}
          className="fixed top-0 left-0 size-3 rounded-full bg-primary pointer-events-none z-[9999] "
        ></div>
      </div>
    </>
  );
};

export default App;
