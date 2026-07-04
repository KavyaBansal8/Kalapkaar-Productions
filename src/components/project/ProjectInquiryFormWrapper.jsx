// components/project/ProjectInquiryFormWrapper.jsx
'use client';

import { useState, useEffect } from 'react';
import ProjectInquiryForm from './ProjectInquiryForm';

export default function ProjectInquiryFormWrapper({ userId }) {
  const [isFormOpen, setIsFormOpen] = useState(false);

  useEffect(() => {
    function handleCardButtonClick(event) {
      const button = event.target.closest('button[data-action="newProject"]');
      if (button) {
        setIsFormOpen(true);
      }
    }

    document.addEventListener('click', handleCardButtonClick);
    return () => {
      document.removeEventListener('click', handleCardButtonClick);
    };
  }, []);

  return (
    <ProjectInquiryForm
      isOpen={isFormOpen}
      onClose={() => setIsFormOpen(false)}
      userId={userId}
    />
  );
}
