import { Play } from "lucide-react";
import { useState } from "react";

export default function VideoProduction() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  return (
    <div className="h-screen w-full bg-[#1a120b] text-[#e2c08d] font-serif overflow-x-hidden">
      {/* Hero Section with Background Image */}
      <div className="relative w-full h-screen">
        {/* Background Image */}
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: "url('/bg3.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          {/* Gradient Overlay for Fade Effect */}
          <div
            className="absolute inset-[-9]"
            style={{
              background: "linear-gradient(to bottom, rgba(24, 16, 8,0.6) 70%, rgba(24, 16, 8,1) 100%)",
            }}
          ></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 flex items-center justify-center h-full text-center px-4 sm:px-6 lg:px-8">
          <div className="w-full max-w-5xl">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 leading-tight text-[#7ae7f3]">
              Transforming Ideas Into Cinematic Masterpieces
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl mb-8 text-[#7ae7f3]">
              A journey from script to screen, crafted with passion.
            </p>
            <button className="bg-[#7ae7f3] hover:bg-[#a66c2e] text-white font-bold py-2 px-6 sm:py-3 sm:px-8 rounded-lg transition duration-300 text-sm sm:text-base">
              Start Your Music Project
            </button>
          </div>
        </div>
      </div>

      {/* Services Section */}
      <div className="py-12 w-full bg-[#1a120b] text-[#e2c08d]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl sm:text-5xl font-bold mb-8 sm:mb-12 text-center tracking-wide drop-shadow-md">
            Services
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12">
            {[
              { title: "Custom Song Composition", desc: "Lyrics, Melody, Arrangement" },
              { title: "Sound Design & Background Scores", desc: "For ads, films, and digital content" },
              { title: "Recording & Mixing", desc: "High-quality audio engineering" },
              { title: "Artist Collaboration & Promotion", desc: "Connect with professionals" },
              { title: "Music Video Production", desc: "Concept, Shoot, Post-production" },
            ].map((service, index) => (
              <div key={index} className="space-y-2">
                <h3 className="text-xl sm:text-2xl font-bold flex items-center text-[#f3c97a]">
                  <span className="mr-2 text-[#e2c08d]">•</span> {service.title}
                </h3>
                <p className="text-[#c8b08d] ml-6">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Portfolio Section */}
      <div className="py-16 w-full bg-[#1a120b]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl sm:text-5xl font-bold mb-8 sm:mb-12 text-center tracking-wide drop-shadow-md text-[#f3c97a]">
            Portfolio
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {[
              { title: "Waves", bg: "bg-gradient-to-tr from-[#1a1a1a] to-[#2a2a2a]" },
              { title: "Acoustic Session", bg: "bg-gradient-to-tr from-[#2f1b0c] to-[#4a2e1a]" },
              { title: "Ethereal", bg: "bg-gradient-to-tr from-[#1c1b3a] to-[#2e2b5a]" },
              { title: "", bg: "bg-gradient-to-tr from-[#2a2a2a] to-[#1a1a1a]", icon: true },
            ].map((item, index) => (
              <div
                key={index}
                className={`relative rounded-xl overflow-hidden aspect-square ${item.bg} flex items-center justify-center cursor-pointer hover:scale-105 transform transition duration-300`}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                {item.icon ? (
                  <div className="z-10 bg-black/50 backdrop-blur-md rounded-full p-4">
                    <Play size={28} className="text-[#e2c08d]" />
                  </div>
                ) : (
                  <h3 className="text-2xl sm:text-3xl font-bold z-10 text-[#f3c97a]">{item.title}</h3>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Testimonials & Contact Section */}
      <div className="py-16 w-full bg-[#1a120b]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl sm:text-5xl font-bold mb-6 text-center tracking-wide drop-shadow-md text-[#f3c97a]">
            Client Testimonials
          </h2>
          <p className="text-lg sm:text-xl mb-10 text-center text-[#c8b08d]">
            Great to work with! Brought our vision to life with exceptional quality.
          </p>

          <form className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl mx-auto">
            <input
              type="text"
              placeholder="Name"
              className="p-3 rounded-lg bg-[#2b211a] border border-[#5e4a36] text-white placeholder-[#a39078]"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <input
              type="email"
              placeholder="Email"
              className="p-3 rounded-lg bg-[#2b211a] border border-[#5e4a36] text-white placeholder-[#a39078]"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <div className="md:col-span-2 mt-4 text-center">
              <button className="bg-[#c8853e] hover:bg-[#a66c2e] text-white font-bold py-2 px-8 rounded-lg transition duration-300">
                Contact Us
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}