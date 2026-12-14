"use client";
import React, { useContext, useState, useEffect } from "react";
import { FullScreenContext } from "../context/FullScreenContext";
import MusicProduction from "../components/MusicProduction";
import VideoProduction from "../components/VideoProduction";
import ShortFilms from "../components/ShortFilms";
import FilmProduction from "../components/FilmProduction";

const services = [
  {
    name: "Music Production",
    image: "/bg2.jpg",
    description: "High-quality music production tailored to perfection.",
    component: <MusicProduction />,
  },
  {
    name: "Video Production",
    image: "/bg3.jpg",
    description:
      "From concept to screen, we bring ideas to life with stunning visuals.",
    component: <VideoProduction />,
  },
  {
    name: "Short Films",
    image: "/bg4.jpg",
    description: "Compelling short films that leave a lasting impact.",
    component: <ShortFilms />,
  },
  {
    name: "Film Production",
    image: "/bg1.jpg",
    description: "End-to-end film production services for breathtaking cinema.",
    component: <FilmProduction />,
  },
];

export default function HomeSection() {
  const context = useContext(FullScreenContext);
  const [activeComponent, setActiveComponent] = useState(null);
  const isFullScreen = context?.isFullScreen;
  const setIsFullScreen = context?.setIsFullScreen;

  // Handle body scroll locking when fullscreen is active
  useEffect(() => {
    if (isFullScreen) {
      // Disable scrolling on the body when in fullscreen mode
      document.body.style.overflow = "hidden";
    } else {
      // Re-enable scrolling when exiting fullscreen mode
      document.body.style.overflow = "auto";
    }

    // Cleanup function to ensure scrolling is re-enabled when component unmounts
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isFullScreen]);

  if (!context) {
    console.error(
      "FullScreenContext is not available! Make sure RootLayout is wrapping HomeSection."
    );
    return null; // Prevent rendering if context is not available
  }

  const openFullScreen = (component) => {
    setActiveComponent(component);
    setIsFullScreen(true);
  };

  const closeFullScreen = () => {
    setActiveComponent(null);
    setIsFullScreen(false);
  };

  return (
    <section
      className="relative w-full min-h-screen flex flex-col justify-end py-10 px-6 pt-24 bg-cover bg-center"
      style={{ backgroundImage: `url('/bg4.jpg')`, color: "#E6C78C" }}
    >
      {/* Full-Screen Mode */}
      {isFullScreen && (
        <div className="fixed inset-0 bg-black flex items-center justify-center z-50 overflow-auto">
          <button
            className="absolute top-5 z-20 right-5 text-yellow bg-[#50351b] px-4 py-2 rounded"
            onClick={closeFullScreen}
          >
            Close
          </button>
          <div className="w-full h-full flex items-center justify-center">
            {activeComponent}
          </div>
        </div>
      )}

      {!isFullScreen && (
        <>
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#2D1E0F]/80 to-[#2D1E0F] opacity-100"></div>

          {/* Content Wrapper */}
          <div className="relative z-10 text-center">
            {/* Section Heading */}
            <h2 className="text-5xl font-bold mb-2 text-[#DBAE67]">
              Our Services
            </h2>

            {/* Underline */}
            <div className="relative w-32 h-2 mx-auto">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-yellow-400 to-transparent"></div>
            </div>

            {/* Services Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 w-full max-w-7xl mx-auto mt-6">
              {services.map((service, index) => (
                <div
                  key={index}
                  className="p-6 rounded-lg transition-transform duration-300 hover:scale-105 cursor-pointer"
                  style={{
                    background: "linear-gradient(145deg, #352412, #1D1208)",
                    boxShadow:
                      "0 10px 30px rgba(0,0,0,0.3), 0 1px 3px rgba(219,174,103,0.2), 0 1px 0 rgba(219,174,103,0.02) inset",
                  }}
                  onClick={() => openFullScreen(service.component)}
                >
                  {/* Background Image */}
                  <div
                    className="w-full h-40 bg-cover bg-center rounded-lg mb-4"
                    style={{ backgroundImage: `url(${service.image})` }}
                  />

                  {/* Service Name */}
                  <h3 className="text-xl font-semibold mb-2 text-[#DBAE67]">
                    {service.name}
                  </h3>
                  <p className="text-sm opacity-80 text-[#D3BF9C]">
                    {service.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </section>
  );
}