// src/app/inquiries/page.js
'use client';

import { useState } from 'react';
import axios from 'axios';

export default function InquiriesPage() {
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [inquiries, setInquiries] = useState({});
  const [loading, setLoading] = useState(false);
  const [loadError, setLoadError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('/api/admin/login', { password });
      if (response.data.success) {
        setAuthenticated(true);
        setError('');
        fetchInquiries();
      }
    } catch (err) {
      setError('Incorrect password. Please try again.');
    }
  };

  const fetchInquiries = async () => {
    try {
      setLoading(true);
      const response = await axios.get('/api/projects/inquiries');
      if (response.data.success) {
        // Group inquiries by subject (or another field)
        const grouped = {};
        response.data.inquiries.forEach(inquiry => {
          const key = inquiry.subject || 'General';
          if (!grouped[key]) grouped[key] = [];
          grouped[key].push(inquiry);
        });
        setInquiries(grouped);
        setLoadError('');
      } else {
        setLoadError('Failed to load inquiries');
      }
    } catch (err) {
      setLoadError('Failed to load inquiries. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (!authenticated) {
    return (
      <div className="flex items-center z-70 justify-center min-h-screen bg-gradient-to-br from-[#3a1c06] to-[#b78e54] text-white">
        <div className="w-full max-w-md p-8 space-y-8 bg-[#2a1909] border border-[#d4a373] rounded-xl shadow-lg">
          <div className="text-center">
            <h1 className="text-3xl font-extrabold text-[#d4a373]">Kalapkaar Productions</h1>
            <h2 className="mt-2 text-lg font-semibold text-gray-300">Inquiries Management</h2>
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
                Access Inquiries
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
        <h1 className="text-3xl font-serif font-bold text-amber-300 mb-6">Inquiries</h1>
        {loading ? (
          <div className="bg-amber-800 p-6 rounded-lg shadow-lg text-amber-200">
            Loading inquiries...
          </div>
        ) : loadError ? (
          <div className="bg-red-900 p-6 rounded-lg shadow-lg text-amber-200">
            {loadError}
          </div>
        ) : Object.keys(inquiries).length === 0 ? (
          <div className="bg-amber-800 p-6 rounded-lg shadow-lg text-amber-200">
            No inquiries found.
          </div>
        ) : (
          <div className="space-y-8">
            {Object.keys(inquiries).map(subject => (
              <div key={subject} className="bg-gradient-to-r from-amber-800 to-amber-900 rounded-lg shadow-lg overflow-hidden">
                <div className="bg-amber-700 p-4">
                  <h2 className="text-xl font-serif font-semibold text-amber-200">{subject}</h2>
                  <p className="text-amber-300 text-sm">{inquiries[subject].length} inquiry(ies)</p>
                </div>
                <div className="divide-y divide-amber-700">
                  {inquiries[subject].map(inquiry => (
                    <div key={inquiry._id} className="p-6">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="text-lg font-medium text-amber-300">{inquiry.name}</h3>
                          <p className="text-amber-200 text-sm">{inquiry.email} • {inquiry.phone}</p>
                        </div>
                        <div className="text-sm text-amber-400">
                          {inquiry.createdAt ? new Date(inquiry.createdAt).toLocaleDateString() : ''}
                        </div>
                      </div>
                      <div className="mt-4">
                        <h4 className="text-amber-300 font-medium">Message</h4>
                        <p className="text-amber-100 mt-1">{inquiry.message}</p>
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
