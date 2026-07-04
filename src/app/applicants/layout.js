// src/app/applicants/layout.js
export default function ApplicantsLayout({ children }) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#3a1c06] to-[#b78e54]">
        {children}
      </div>
    );
  }
  
  export const metadata = {
    title: 'Applicants Management - Kalapkaar Productions',
    description: 'Manage applicants for Kalapkaar Production House',
  };
  
  ApplicantsLayout.noRootLayout = true;
  