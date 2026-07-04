// src/app/applicants/page.js
'use client';

import { useState, useEffect } from 'react';
import axios from 'axios';

export default function ApplicantsPage() {
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [applicants, setApplicants] = useState([]);
  const [loading, setLoading] = useState(false);
  const [loadError, setLoadError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('/api/admin/login', { password });
      if (response.data.success) {
        setAuthenticated(true);
        setError('');
        fetchApplicants();
      }
    } catch (err) {
      setError('Incorrect password. Please try again.');
    }
  };
  
  const fetchApplicants = async () => {
    try {
      setLoading(true);
      const response = await axios.get('/api/applicants');
      if (response.data.success) {
        // Group applicants by vacancy title
        const groupedApplicants = {};
        response.data.applicants.forEach(applicant => {
          if (!groupedApplicants[applicant.vacancyTitle]) {
            groupedApplicants[applicant.vacancyTitle] = [];
          }
          groupedApplicants[applicant.vacancyTitle].push(applicant);
        });
        
        setApplicants(groupedApplicants);
        setLoadError('');
      } else {
        setLoadError('Failed to load applicants');
      }
    } catch (err) {
      console.error('Error fetching applicants:', err);
      setLoadError('Failed to load applicants. Please try again.');
    } finally {
      setLoading(false);
    }
  };
  
  if (!authenticated) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-[#3a1c06] to-[#b78e54] text-white">
        <div className="w-full max-w-md p-8 space-y-8 bg-[#2a1909] border border-[#d4a373] rounded-xl shadow-lg">
          <div className="text-center">
            <h1 className="text-3xl font-extrabold text-[#d4a373]">Kalapkaar Productions</h1>
            <h2 className="mt-2 text-lg font-semibold text-gray-300">Applicants Management</h2>
          </div>

          <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-400">
                Enter Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="block w-full px-3 py-2 mt-1 bg-[#3a1c06] border border-[#d4a373] text-white rounded-md shadow-sm focus:outline-none focus:ring-[#d4a373] focus:border-[#d4a373]"
                placeholder="Enter admin password"
              />
            </div>

            {error && <div className="text-sm text-red-400">{error}</div>}

            <div>
              <button
                type="submit"
                className="flex justify-center w-full px-4 py-2 text-sm font-bold text-[#3a1c06] bg-[#d4a373] rounded-md shadow-md hover:bg-[#e5b97a] transition-all"
              >
                Access Applicants
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-900 to-amber-950 p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-serif font-bold text-amber-300 mb-6">Applicants</h1>
        
        {loading ? (
          <div className="bg-amber-800 p-6 rounded-lg shadow-lg text-amber-200">
            Loading applicants...
          </div>
        ) : loadError ? (
          <div className="bg-red-900 p-6 rounded-lg shadow-lg text-amber-200">
            {loadError}
          </div>
        ) : Object.keys(applicants).length === 0 ? (
          <div className="bg-amber-800 p-6 rounded-lg shadow-lg text-amber-200">
            No applicants found.
          </div>
        ) : (
          <div className="space-y-8">
            {Object.keys(applicants).map(vacancyTitle => (
              <div key={vacancyTitle} className="bg-gradient-to-r from-amber-800 to-amber-900 rounded-lg shadow-lg overflow-hidden">
                <div className="bg-amber-700 p-4">
                  <h2 className="text-xl font-serif font-semibold text-amber-200">{vacancyTitle}</h2>
                  <p className="text-amber-300 text-sm">{applicants[vacancyTitle].length} applicant(s)</p>
                </div>
                
                <div className="divide-y divide-amber-700">
                  {applicants[vacancyTitle].map(applicant => (
                    <div key={applicant._id} className="p-6">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="text-lg font-medium text-amber-300">{applicant.fullName}</h3>
                          <p className="text-amber-200 text-sm">{applicant.email} • {applicant.phone}</p>
                          <p className="text-amber-200 text-sm mt-1">Experience: {applicant.experience}</p>
                        </div>
                        <div className="text-sm text-amber-400">
                          {new Date(applicant.createdAt).toLocaleDateString()}
                        </div>
                      </div>
                      
                      <div className="mt-4">
                        <h4 className="text-amber-300 font-medium">Cover Letter</h4>
                        <p className="text-amber-100 mt-1">{applicant.coverLetter}</p>
                      </div>
                      
                      <div className="mt-4">
                        <a 
                          href={applicant.resumeUrl} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="inline-flex items-center px-4 py-2 bg-amber-700 text-amber-200 rounded-md hover:bg-amber-600"
                        >
                          View Resume
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
