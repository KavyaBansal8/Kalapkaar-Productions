import { FaFacebook, FaInstagram, FaSpotify, FaYoutube } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-b from-[#3a240b] to-[#1e1206] text-[#d4a373] py-15 px-6">
      <div className="max-w-6xl mx-auto flex flex-col items-center text-center">
        {/* Logo */}
        <h1 className="text-4xl font-bold tracking-wide">KALAPKAAR PRODUCTIONS</h1>
        <p className="mt-2 text-sm font-light">Bringing Art to Life</p>

        {/* Social Icons */}
        <div className="flex space-x-6 mt-4">
          <a
            href="https://www.facebook.com/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
          >
            <FaFacebook className="text-2xl cursor-pointer hover:text-[#f4c26c] transition" />
          </a>
          <a
            href="https://www.instagram.com/kalapkaarprod/profilecard/?igsh=MWpmODN3aTZyM3A3MA=="
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
          >
            <FaInstagram className="text-2xl cursor-pointer hover:text-[#f4c26c] transition" />
          </a>
          <a
            href="https://open.spotify.com/artist/0mwkZaXc24FiKvAbH2GOXj"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Spotify"
          >
            <FaSpotify className="text-2xl cursor-pointer hover:text-[#f4c26c] transition" />
          </a>
          <a
            href="https://www.youtube.com/@kkc_9"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="YouTube"
          >
            <FaYoutube className="text-2xl cursor-pointer hover:text-[#f4c26c] transition" />
          </a>
        </div>

        {/* Links */}
        <div className="mt-6 space-x-6">
          <a href="#" className="text-sm hover:text-[#f4c26c] transition">Home</a>
          <a href="#" className="text-sm hover:text-[#f4c26c] transition">About</a>
          <a href="#" className="text-sm hover:text-[#f4c26c] transition">Projects</a>
          <a href="#" className="text-sm hover:text-[#f4c26c] transition">Contact</a>
        </div>

        {/* Copyright */}
        <p className="mt-6 text-xs opacity-80">
          © {new Date().getFullYear()} Kalapkaar Productions. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
