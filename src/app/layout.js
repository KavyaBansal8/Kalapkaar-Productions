// src/app/layout.js
'use client';
import './globals.css';
import Navbar from '../components/Navbar';
import FloatingButton from '../components/FloatingButton';
import ChatbotButton from '../components/ChatbotButton';
import { useState, createContext } from 'react';
import { usePathname } from 'next/navigation';

export const FullScreenContext = createContext(null);

export default function RootLayout({ children }) {
  const [isFullScreen, setIsFullScreen] = useState(false);
  const pathname = usePathname();
  
  // Check if we're in sections where navbar and floating button shouldn't appear
  const isVacancySection = pathname?.startsWith('/addvacancies');
  const isApplicantsSection = pathname?.startsWith('/applicants');
  const isInquiriesSection = pathname?.startsWith('/inquiries');
  const isResumeSection = pathname?.startsWith('/resume-placeholder-url');
  const isWelcome = pathname?.startsWith('/auth/welcome');
  const shouldHideComponents = isFullScreen || isVacancySection || isApplicantsSection || isResumeSection || isWelcome || isInquiriesSection ;

  return (
    <FullScreenContext.Provider value={{ isFullScreen, setIsFullScreen }}>
      <html lang="en">
        <body>
          {!shouldHideComponents && <Navbar />}
          {children}
          {!shouldHideComponents && <FloatingButton />}
          {!shouldHideComponents && <ChatbotButton />}
        </body>
      </html>
    </FullScreenContext.Provider>
  );
}