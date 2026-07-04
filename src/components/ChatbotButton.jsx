'use client';
import { useState, useEffect } from 'react';
import Chatbot from './Chatbot';

export default function ChatbotButton() {
  const [isChatbotOpen, setIsChatbotOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY && isVisible) {
        setIsVisible(false);
      } else if (currentScrollY < lastScrollY && !isVisible) {
        setIsVisible(true);
      }
      setLastScrollY(currentScrollY);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY, isVisible]);

  // Disable body scroll when chatbot is open
  useEffect(() => {
    if (isChatbotOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    // Clean up in case component unmounts while open
    return () => {
      document.body.style.overflow = '';
    };
  }, [isChatbotOpen]);

  const toggleChatbot = () => setIsChatbotOpen((open) => !open);

  return (
    <>
      {/* Chatbot Button */}
      <div className={`fixed bottom-24 right-6 z-40 transition-all duration-300 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-16 opacity-0'}`}>
        <button
          onClick={toggleChatbot}
          className="bg-gradient-to-r from-yellow-800 to-yellow-600 text-white text-lg font-semibold py-3 px-6 rounded-full shadow-2xl border border-yellow-800 transform hover:scale-110 transition-all uppercase tracking-wide flex items-center gap-2"
          aria-label="Open Chatbot"
        >
          {/* Chat icon */}
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            className="w-6 h-6"
          >
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
          </svg>
          Chat
        </button>
      </div>

      {/* Chatbot Component */}
      {isChatbotOpen && <Chatbot onClose={toggleChatbot} />}
    </>
  );
}
