"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { useRouter, usePathname } from "next/navigation";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollToSection = sectionId => {
    setIsMenuOpen(false);

    if (window.sectionRefs && window.sectionRefs[sectionId]?.current) {
      const element = window.sectionRefs[sectionId].current;

      if (sectionId === "footer") {
        // Simply scroll to the bottom of the page for the footer
        window.scrollTo({
          top: document.documentElement.scrollHeight,
          behavior: "smooth",
        });
      } else {
        element.scrollIntoView({
          behavior: "smooth",
        });
      }
    }
  };

  const navigateToSection = sectionId => {
    setIsMenuOpen(false);

    if (pathname === '/') {
      scrollToSection(sectionId);
    } else {
      // Remember the target section, then scroll once the homepage mounts
      sessionStorage.setItem('kalapkaar-scroll-to', sectionId);
      router.push('/');
    }
  };

  const handleLogin = () => {
    router.push("/auth/signin");
  };

  const handleSignup = () => {
    router.push("/auth/signup");
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 text-2xl transition-all duration-300 ${
        isScrolled ? "py-2" : "py-4"
      }`}
      style={{
        backgroundColor: isScrolled ? "rgba(29, 18, 8, 0.95)" : "transparent",
        boxShadow: isScrolled ? "0 2px 15px rgba(0, 0, 0, 0.5)" : "none",
        borderBottom: isScrolled
          ? "1px solid rgba(219, 174, 103, 0.2)"
          : "none",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Image src="/logo.jpg" alt="Logo" width={40} height={40} />
            <div className="flex-shrink-0 px-3">
              <h1
                className="text-2xl font-bold hover:opacity-80 transition-opacity cursor-pointer"
                style={{ color: "#fbedae" }}
              >
                Kalapkaar Productions
              </h1>
            </div>
          </div>

          <div className="hidden md:block text-2xl">
            <div className="ml-10 flex items-center space-x-8">
              <button
                onClick={() => navigateToSection("home")}
                className="transition-all duration-200 hover:text-white relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 hover:after:w-full after:bg-white after:transition-all after:duration-300"
                style={{ color: "#E6C78C", fontWeight: 500 }}
              >
                Home
              </button>
              <button
                onClick={() => navigateToSection("testimonials")}
                className="transition-all duration-200 hover:text-white relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 hover:after:w-full after:bg-white after:transition-all after:duration-300"
                style={{ color: "#E6C78C", fontWeight: 500 }}
              >
                Testimonials
              </button>
              <button
                onClick={() => navigateToSection("faq")}
                className="transition-all duration-200 hover:text-white relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 hover:after:w-full after:bg-white after:transition-all after:duration-300"
                style={{ color: "#E6C78C", fontWeight: 500 }}
              >
                FAQ
              </button>
              <button
                onClick={() => navigateToSection("footer")}
                className="transition-all duration-200 hover:text-white relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 hover:after:w-full after:bg-white after:transition-all after:duration-300"
                style={{ color: "#E6C78C", fontWeight: 500 }}
              >
                Contact Us
              </button>
              <div className="flex space-x-4">
                <button
                  onClick={handleLogin}
                  className="px-4 py-2 rounded-3xl transition-all duration-300 relative overflow-hidden border-2 border-transparent 
             before:absolute before:inset-0 before:rounded-3xl before:border before:border-yellow-500 before:opacity-0 
             before:transition-opacity before:duration-300 hover:before:opacity-100 hover:shadow-yellow-500/50 
             hover:shadow-3xl hover:scale-105 hover:text-white"
                  style={{
                    backgroundColor: "transparent",
                    color: "#DBAE67",
                  }}
                >
                  Login
                </button>

                <button
                  onClick={handleSignup}
                  className="px-4 py-2 rounded-3xl transition-all duration-300 relative overflow-hidden border-2 border-transparent 
             before:absolute before:inset-0 before:rounded-md before:border before:border-yellow-500 before:opacity-0 
             before:transition-opacity before:duration-300 hover:before:opacity-100 hover:shadow-yellow-500/50 
             hover:shadow-md hover:scale-105 hover:text-white"
                  style={{
                    background: "linear-gradient(145deg, #DBAE67, #8C6D3F)",
                    color: "#26180A",
                    fontWeight: "bold",
                  }}
                >
                  Signup
                </button>
              </div>
            </div>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md focus:outline-none hover:bg-yellow-900 hover:bg-opacity-20 transition-colors"
              style={{ color: "#DBAE67" }}
            >
              <span className="sr-only">Open main menu</span>
              {isMenuOpen ? (
                <svg
                  className="block h-6 w-6"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              ) : (
                <svg
                  className="block h-6 w-6"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden">
          <div
            className="px-2 pt-2 pb-3 space-y-1 sm:px-3"
            style={{
              backgroundColor: "rgba(29, 18, 8, 0.98)",
              borderTop: "1px solid rgba(219, 174, 103, 0.2)",
            }}
          >
            <button
              onClick={() => navigateToSection("home")}
              className="block px-3 py-2 font-medium rounded-md w-full text-left hover:bg-opacity-20 hover:bg-yellow-900 transition-colors duration-200 hover:text-white"
              style={{ color: "#E6C78C" }}
            >
              Home
            </button>
            <button
              onClick={() => navigateToSection("testimonials")}
              className="block px-3 py-2 font-medium rounded-md w-full text-left hover:bg-opacity-20 hover:bg-yellow-900 transition-colors duration-200 hover:text-white"
              style={{ color: "#E6C78C" }}
            >
              Testimonials
            </button>
            <button
              onClick={() => navigateToSection("faq")}
              className="block px-3 py-2 font-medium rounded-md w-full text-left hover:bg-opacity-20 hover:bg-yellow-900 transition-colors duration-200 hover:text-white"
              style={{ color: "#E6C78C" }}
            >
              FAQ
            </button>
            <button
              onClick={() => navigateToSection("footer")}
              className="block px-3 py-2 font-medium rounded-md w-full text-left hover:bg-opacity-20 hover:bg-yellow-900 transition-colors duration-200 hover:text-white"
              style={{ color: "#E6C78C" }}
            >
              Contact Us
            </button>
            <div className="flex flex-col space-y-2 px-3 pt-2">
              <button
                onClick={handleLogin}
                className="px-4 py-2 rounded-md transition-all duration-300 hover:shadow-lg hover:shadow-yellow-900/50 hover:translate-y-[-2px]"
                style={{
                  backgroundColor: "transparent",
                  border: "1px solid #DBAE67",
                  color: "#DBAE67",
                }}
              >
                Login
              </button>
              <button
                onClick={handleSignup}
                className="px-4 py-2 rounded-md transition-all duration-300 hover:shadow-lg hover:shadow-yellow-900/50 hover:translate-y-[-2px]"
                style={{
                  background: "linear-gradient(145deg, #DBAE67, #8C6D3F)",
                  color: "#26180A",
                  fontWeight: "bold",
                }}
              >
                Sign up
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
