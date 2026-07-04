"use client";
import { useState } from 'react';
import axios from 'axios';
import VacancyList from '../../components/vacancies/VacancyList';

const AddVacanciesPage = () => {
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('/api/admin/login', { password });
      if (response.data.success) {
        setAuthenticated(true);
        setError('');
      }
    } catch (err) {
      setError('Incorrect password. Please try again.');
    }
  };

  if (authenticated) {
    return <VacancyList />;
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-[#3a1c06] to-[#b78e54] text-white">
      <div className="w-full max-w-md p-8 space-y-8 bg-[#2a1909] border border-[#d4a373] rounded-xl shadow-lg">
        <div className="text-center">
          <h1 className="text-3xl font-extrabold text-[#d4a373]">Kalapkaar Productions</h1>
          <h2 className="mt-2 text-lg font-semibold text-gray-300">Vacancy Management</h2>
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
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddVacanciesPage;
