'use client'; 

import { useState, useEffect } from 'react';
import { Sun, Feather, User, Mail, Phone, Briefcase, X } from 'lucide-react';
import axios from 'axios';

// Application Form Component
const ApplicationForm = ({ vacancy, onClose }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    experience: '',
    coverLetter: '',
    resume: null
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };
  
  const handleFileChange = (e) => {
    setFormData({
      ...formData,
      resume: e.target.files[0]
    });
  };
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError('');
    
    try {
      // In a real app, you'd upload the resume to a storage service
      // and get back a URL. For this example, we'll just use a placeholder
      const resumeUrl = "resume-placeholder-url";
      
      // Create the applicant data object
      const applicantData = {
        fullName: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        experience: formData.experience,
        coverLetter: formData.coverLetter,
        resumeUrl: resumeUrl,
        vacancy: vacancy._id, // MongoDB ID
        vacancyTitle: vacancy.title
      };
      
      // Submit to API
      const response = await axios.post('/api/applicants', applicantData);
      
      if (response.data.success) {
        alert('Application submitted successfully!');
        onClose();
      } else {
        setSubmitError(response.data.message || 'Failed to submit application');
      }
    } catch (err) {
      console.error('Error submitting application:', err);
      setSubmitError(err.response?.data?.message || 'Failed to submit application. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };
  
  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 z-50 flex items-center justify-center p-4">
      <div className="bg-gradient-to-br from-amber-900 to-amber-800 rounded-lg shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-serif font-semibold text-amber-200">
              Apply for: {vacancy.title}
            </h2>
            <button 
              onClick={onClose}
              className="p-2 text-amber-300 bg-amber-900 rounded-full hover:bg-amber-800"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          
          {submitError && (
            <div className="mb-4 p-3 bg-red-900 text-amber-100 rounded-md">
              {submitError}
            </div>
          )}
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div>
                <label htmlFor="fullName" className="block text-sm font-medium text-amber-100">
                  Full Name
                </label>
                <div className="mt-1 relative rounded-md shadow-sm">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <User className="h-5 w-5 text-amber-500" />
                  </div>
                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    required
                    className="block w-full pl-10 px-3 py-2 bg-amber-50 border border-amber-300 rounded-md shadow-sm focus:outline-none focus:ring-amber-500 focus:border-amber-500 text-amber-900"
                  />
                </div>
              </div>
              
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-amber-100">
                  Email Address
                </label>
                <div className="mt-1 relative rounded-md shadow-sm">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Mail className="h-5 w-5 text-amber-500" />
                  </div>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="block w-full pl-10 px-3 py-2 bg-amber-50 border border-amber-300 rounded-md shadow-sm focus:outline-none focus:ring-amber-500 focus:border-amber-500 text-amber-900"
                  />
                </div>
              </div>
              
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-amber-100">
                  Phone Number
                </label>
                <div className="mt-1 relative rounded-md shadow-sm">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Phone className="h-5 w-5 text-amber-500" />
                  </div>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="block w-full pl-10 px-3 py-2 bg-amber-50 border border-amber-300 rounded-md shadow-sm focus:outline-none focus:ring-amber-500 focus:border-amber-500 text-amber-900"
                  />
                </div>
              </div>
              
              <div>
                <label htmlFor="experience" className="block text-sm font-medium text-amber-100">
                  Years of Experience
                </label>
                <div className="mt-1 relative rounded-md shadow-sm">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Briefcase className="h-5 w-5 text-amber-500" />
                  </div>
                  <input
                    type="text"
                    id="experience"
                    name="experience"
                    value={formData.experience}
                    onChange={handleChange}
                    required
                    className="block w-full pl-10 px-3 py-2 bg-amber-50 border border-amber-300 rounded-md shadow-sm focus:outline-none focus:ring-amber-500 focus:border-amber-500 text-amber-900"
                  />
                </div>
              </div>
              
              <div className="md:col-span-2">
                <label htmlFor="coverLetter" className="block text-sm font-medium text-amber-100">
                  Cover Letter
                </label>
                <textarea
                  id="coverLetter"
                  name="coverLetter"
                  rows="4"
                  value={formData.coverLetter}
                  onChange={handleChange}
                  required
                  className="block w-full px-3 py-2 mt-1 bg-amber-50 border border-amber-300 rounded-md shadow-sm focus:outline-none focus:ring-amber-500 focus:border-amber-500 text-amber-900"
                  placeholder="Tell us why you're a good fit for this position..."
                ></textarea>
              </div>
              
              <div className="md:col-span-2">
                <label htmlFor="resume" className="block text-sm font-medium text-amber-100">
                  Upload Resume (PDF)
                </label>
                <input
                  type="file"
                  id="resume"
                  name="resume"
                  accept=".pdf"
                  onChange={handleFileChange}
                  required
                  className="block w-full px-3 py-2 mt-1 text-amber-100 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-amber-700 file:text-amber-100 hover:file:bg-amber-600"
                />
              </div>
            </div>
            
            <div className="flex justify-end space-x-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-sm font-medium text-amber-800 bg-amber-100 border border-amber-300 rounded-md shadow-sm hover:bg-amber-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-500"
                disabled={isSubmitting}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 text-sm font-medium text-amber-50 bg-amber-700 border border-transparent rounded-md shadow-sm hover:bg-amber-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-500"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Submitting...' : 'Submit Application'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

// Public Vacancy List Component
const PublicVacancyList = ({ vacancies, onClose }) => {
  const [selectedVacancy, setSelectedVacancy] = useState(null);
  
  // Decorative element to mimic the feather logo
  const FeatherDecoration = () => (
    <div className="flex justify-center mb-2">
      <div className="relative">
        <Sun className="text-amber-400 w-10 h-10" />
        <div className="absolute top-0 left-0 w-full h-full flex items-center justify-center">
          <div className="bg-amber-300 rounded-full w-4 h-4"></div>
        </div>
      </div>
    </div>
  );
  
  const LogoHeader = () => (
    <div className="flex flex-col items-center mb-4">
      <div className="flex justify-center mb-1">
        {[...Array(5)].map((_, i) => (
          <Feather 
            key={i} 
            className={`text-amber-300 w-6 h-6 transform ${i % 2 === 0 ? 'rotate-12' : '-rotate-12'}`} 
            style={{ margin: '0 -3px' }} 
          />
        ))}
      </div>
      <Sun className="text-amber-400 w-10 h-10 mb-1" />
      <div className="flex justify-center mt-1">
        {[...Array(5)].map((_, i) => (
          <Feather 
            key={i} 
            className={`text-amber-300 w-6 h-6 transform ${i % 2 === 0 ? '-rotate-12' : 'rotate-12'}`} 
            style={{ margin: '0 -3px' }} 
          />
        ))}
      </div>
    </div>
  );
  
  return (
    <div className="fixed inset-0 z-50 bg-amber-950 overflow-y-auto">
      <div className="px-4 py-8 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="text-center">
          <LogoHeader />
          <h1 className="text-4xl font-serif font-bold text-amber-300 mb-2">KALAPKAAR</h1>
          <p className="text-amber-200 text-lg tracking-wide mb-8">PRODUCTIONS</p>
        </div>
        
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-serif text-amber-100">Career Opportunities</h2>
          <button
            onClick={onClose}
            className="px-4 py-2 font-serif text-amber-950 bg-amber-400 rounded-md hover:bg-amber-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-500 shadow-lg"
          >
            Close
          </button>
        </div>
        
        <div className="mt-8 overflow-hidden shadow-xl rounded-lg">
          <ul className="divide-y divide-amber-700">
            {vacancies.length > 0 ? (
              vacancies.map((vacancy) => (
                <li key={vacancy._id} className="bg-gradient-to-r from-amber-800 to-amber-900">
                  <div className="px-6 py-5">
                    <FeatherDecoration />
                    <div className="flex items-center justify-between">
                      <h3 className="text-xl font-serif leading-6 text-amber-300">{vacancy.title}</h3>
                      <button 
                        onClick={() => setSelectedVacancy(vacancy)}
                        className="px-4 py-2 text-sm font-medium text-amber-50 bg-amber-700 border border-transparent rounded-md shadow-sm hover:bg-amber-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-500"
                      >
                        Apply
                      </button>
                    </div>
                    <p className="mt-1 font-serif text-sm text-amber-200">
                      {vacancy.department} • {vacancy.location} • {vacancy.experience}
                    </p>
                    <p className="mt-3 text-sm text-amber-100">{vacancy.description}</p>
                    <div className="mt-3">
                      <span className="font-medium text-amber-300">Requirements:</span>
                      <p className="text-sm text-amber-100">{vacancy.requirements}</p>
                    </div>
                    <div className="mt-2">
                      <span className="font-medium text-amber-300">Contact:</span>
                      <p className="text-sm text-amber-100">{vacancy.contactEmail}</p>
                    </div>
                  </div>
                </li>
              ))
            ) : (
              <li className="px-4 py-5 text-center bg-gradient-to-r from-amber-800 to-amber-900">
                <p className="text-amber-200">No vacancies available at the moment.</p>
              </li>
            )}
          </ul>
        </div>
      </div>
      
      {selectedVacancy && (
        <ApplicationForm 
          vacancy={selectedVacancy} 
          onClose={() => setSelectedVacancy(null)} 
        />
      )}
    </div>
  );
};

export default function FloatingButton() {
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [showVacancyList, setShowVacancyList] = useState(false);
  const [vacancies, setVacancies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Fetch vacancies from the API
  useEffect(() => {
    const fetchVacancies = async () => {
      try {
        setLoading(true);
        const response = await axios.get('/api/vacancies');
        setVacancies(response.data.vacancies || []);
        setError(null);
      } catch (err) {
        console.error('Error fetching vacancies:', err);
        setError('Failed to load vacancies. Please try again later.');
      } finally {
        setLoading(false);
      }
    };
    
    fetchVacancies();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Hide button when scrolling down, show when scrolling up
      if (currentScrollY > lastScrollY && isVisible) {
        setIsVisible(false);
      } else if (currentScrollY < lastScrollY && !isVisible) {
        setIsVisible(true);
      }
      
      setLastScrollY(currentScrollY);
    };
    
    window.addEventListener('scroll', handleScroll);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [lastScrollY, isVisible]);

  return (
    <>
      <div className={`fixed bottom-6 right-6 z-50 transition-all duration-300 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-16 opacity-0'}`}>
        <button 
          onClick={() => setShowVacancyList(true)}
          className="bg-gradient-to-r from-yellow-800 to-yellow-600 text-white text-lg font-semibold py-4 px-8 rounded-full shadow-2xl border border-yellow-800 transform hover:scale-110 transition-all uppercase tracking-wide"
        >
          Apply Now
        </button>
      </div>
      
      {showVacancyList && (
        <PublicVacancyList 
          vacancies={vacancies} 
          onClose={() => setShowVacancyList(false)} 
        />
      )}
    </>
  );
}
