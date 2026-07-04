// src/app/addvacancies/layout.js
export default function VacancyLayout({ children }) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#3a1c06] to-[#b78e54]">
        {children}
      </div>
    );
  }
  
  export const metadata = {
    title: 'Vacancy Management - Kalapkaar Productions',
    description: 'Manage vacancies for Kalapkaar Production House with a premium experience',
  };
  
  VacancyLayout.noRootLayout = true;
  