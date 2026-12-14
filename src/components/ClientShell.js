'use client';
import { useState } from 'react';
import { usePathname } from 'next/navigation';
import Navbar from './Navbar';
import FloatingButton from './FloatingButton';
import ChatbotButton from './ChatbotButton';
import { FullScreenContext } from '../context/FullScreenContext';

export default function ClientShell({ children }) {
  const [isFullScreen, setIsFullScreen] = useState(false);
  const pathname = usePathname();

  // Check if we're in sections where navbar and floating button shouldn't appear
  const isVacancySection = pathname?.startsWith('/addvacancies');
  const isApplicantsSection = pathname?.startsWith('/applicants');
  const isInquiriesSection = pathname?.startsWith('/inquiries');
  const isResumeSection = pathname?.startsWith('/resume-placeholder-url');
  const isWelcome = pathname?.startsWith('/auth/welcome');
  const shouldHideComponents = isFullScreen || isVacancySection || isApplicantsSection || isResumeSection || isWelcome || isInquiriesSection;

  return (
    <FullScreenContext.Provider value={{ isFullScreen, setIsFullScreen }}>
      {!shouldHideComponents && <Navbar />}
      {children}
      {!shouldHideComponents && <FloatingButton />}
      {!shouldHideComponents && <ChatbotButton />}
    </FullScreenContext.Provider>
  );
}
