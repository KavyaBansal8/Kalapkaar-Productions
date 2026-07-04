import React, { useState, useEffect } from 'react';
import { Sun, Feather, Edit, Trash2 } from 'lucide-react';
import axios from 'axios';

const VacancyForm = ({ onSubmit, initialData, onCancel }) => {
  const [formData, setFormData] = useState({
    title: '',
    department: '',
    location: '',
    experience: '',
    description: '',
    requirements: '',
    contactEmail: ''
  });
  
  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    }
  }, [initialData]);
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };
  
  return (
    <div className="p-6 rounded-lg shadow-lg bg-gradient-to-br from-amber-900 to-amber-800">
      <h2 className="text-xl font-serif font-semibold text-amber-200">
        {initialData ? 'Edit Vacancy' : 'Add New Vacancy'}
      </h2>
      
      <form onSubmit={handleSubmit} className="mt-6 space-y-6">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div>
            <label htmlFor="title" className="block text-sm font-medium text-amber-100">
              Job Title
            </label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
              className="block w-full px-3 py-2 mt-1 bg-amber-50 border border-amber-300 rounded-md shadow-sm focus:outline-none focus:ring-amber-500 focus:border-amber-500 text-amber-900"
            />
          </div>
          
          <div>
            <label htmlFor="department" className="block text-sm font-medium text-amber-100">
              Department
            </label>
            <input
              type="text"
              id="department"
              name="department"
              value={formData.department}
              onChange={handleChange}
              required
              className="block w-full px-3 py-2 mt-1 bg-amber-50 border border-amber-300 rounded-md shadow-sm focus:outline-none focus:ring-amber-500 focus:border-amber-500 text-amber-900"
            />
          </div>
          
          <div>
            <label htmlFor="location" className="block text-sm font-medium text-amber-100">
              Location
            </label>
            <input
              type="text"
              id="location"
              name="location"
              value={formData.location}
              onChange={handleChange}
              required
              className="block w-full px-3 py-2 mt-1 bg-amber-50 border border-amber-300 rounded-md shadow-sm focus:outline-none focus:ring-amber-500 focus:border-amber-500 text-amber-900"
            />
          </div>
          
          <div>
            <label htmlFor="experience" className="block text-sm font-medium text-amber-100">
              Experience Required
            </label>
            <input
              type="text"
              id="experience"
              name="experience"
              value={formData.experience}
              onChange={handleChange}
              required
              className="block w-full px-3 py-2 mt-1 bg-amber-50 border border-amber-300 rounded-md shadow-sm focus:outline-none focus:ring-amber-500 focus:border-amber-500 text-amber-900"
              placeholder="e.g. 2-3 years"
            />
          </div>
          
          <div className="md:col-span-2">
            <label htmlFor="description" className="block text-sm font-medium text-amber-100">
              Job Description
            </label>
            <textarea
              id="description"
              name="description"
              rows="3"
              value={formData.description}
              onChange={handleChange}
              required
              className="block w-full px-3 py-2 mt-1 bg-amber-50 border border-amber-300 rounded-md shadow-sm focus:outline-none focus:ring-amber-500 focus:border-amber-500 text-amber-900"
            ></textarea>
          </div>
          
          <div className="md:col-span-2">
            <label htmlFor="requirements" className="block text-sm font-medium text-amber-100">
              Requirements
            </label>
            <textarea
              id="requirements"
              name="requirements"
              rows="3"
              value={formData.requirements}
              onChange={handleChange}
              required
              className="block w-full px-3 py-2 mt-1 bg-amber-50 border border-amber-300 rounded-md shadow-sm focus:outline-none focus:ring-amber-500 focus:border-amber-500 text-amber-900"
            ></textarea>
          </div>
          
          <div className="md:col-span-2">
            <label htmlFor="contactEmail" className="block text-sm font-medium text-amber-100">
              Contact Email
            </label>
            <input
              type="email"
              id="contactEmail"
              name="contactEmail"
              value={formData.contactEmail}
              onChange={handleChange}
              required
              className="block w-full px-3 py-2 mt-1 bg-amber-50 border border-amber-300 rounded-md shadow-sm focus:outline-none focus:ring-amber-500 focus:border-amber-500 text-amber-900"
            />
          </div>
        </div>
        
        <div className="flex justify-end space-x-3">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 text-sm font-medium text-amber-800 bg-amber-100 border border-amber-300 rounded-md shadow-sm hover:bg-amber-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-500"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-4 py-2 text-sm font-medium text-amber-50 bg-amber-700 border border-transparent rounded-md shadow-sm hover:bg-amber-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-500"
          >
            {initialData ? 'Update Vacancy' : 'Add Vacancy'}
          </button>
        </div>
      </form>
    </div>
  );
};

const VacancyList = () => {
  const [vacancies, setVacancies] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingVacancy, setEditingVacancy] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Fetch vacancies from MongoDB when component mounts
  useEffect(() => {
    fetchVacancies();
  }, []);
  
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
  
  const handleAddVacancy = async (newVacancy) => {
    try {
      const response = await axios.post('/api/vacancies', newVacancy);
      if (response.data.vacancy) {
        await fetchVacancies(); // Refresh the list after adding
        setShowForm(false);
      }
    } catch (err) {
      console.error('Error adding vacancy:', err);
      alert('Failed to add vacancy. Please try again.');
    }
  };
  
  const handleEditVacancy = (vacancy) => {
    setEditingVacancy(vacancy);
    setShowForm(true);
  };
  
  const handleUpdateVacancy = async (updatedVacancy) => {
    try {
      const response = await axios.put(`/api/vacancies/${updatedVacancy._id}`, updatedVacancy);
      if (response.data.vacancy) {
        await fetchVacancies(); // Refresh the list after updating
        setShowForm(false);
        setEditingVacancy(null);
      }
    } catch (err) {
      console.error('Error updating vacancy:', err);
      alert('Failed to update vacancy. Please try again.');
    }
  };
  
  const handleDeleteVacancy = async (id) => {
    if (window.confirm('Are you sure you want to delete this vacancy?')) {
      try {
        await axios.delete(`/api/vacancies/${id}`);
        await fetchVacancies(); // Refresh the list after deleting
      } catch (err) {
        console.error('Error deleting vacancy:', err);
        alert('Failed to delete vacancy. Please try again.');
      }
    }
  };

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
    <div className="min-h-screen bg-gradient-to-b from-amber-900 to-amber-950">
      <div className="px-4 py-8 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="text-center">
          <LogoHeader />
          <h1 className="text-4xl font-serif font-bold text-amber-300 mb-2">KALAPKAAR</h1>
          <p className="text-amber-200 text-lg tracking-wide mb-8">PRODUCTIONS</p>
        </div>
        
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-serif text-amber-100">Career Opportunities</h2>
          <button
            onClick={() => {
              setEditingVacancy(null);
              setShowForm(true);
            }}
            className="px-4 py-2 font-serif text-amber-950 bg-amber-400 rounded-md hover:bg-amber-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-500 shadow-lg"
          >
            Add Vacancy
          </button>
        </div>
        
        {showForm ? (
          <div className="mt-8">
            <VacancyForm
              onSubmit={editingVacancy ? handleUpdateVacancy : handleAddVacancy}
              initialData={editingVacancy}
              onCancel={() => {
                setShowForm(false);
                setEditingVacancy(null);
              }}
            />
          </div>
        ) : (
          <div className="mt-8 overflow-hidden shadow-xl rounded-lg">
            {loading ? (
              <div className="px-6 py-10 text-center bg-gradient-to-r from-amber-800 to-amber-900">
                <p className="text-amber-200">Loading vacancies...</p>
              </div>
            ) : error ? (
              <div className="px-6 py-10 text-center bg-gradient-to-r from-amber-800 to-amber-900">
                <p className="text-amber-200">{error}</p>
              </div>
            ) : (
              <ul className="divide-y divide-amber-700">
                {vacancies.length > 0 ? (
                  vacancies.map((vacancy) => (
                    <li key={vacancy._id} className="bg-gradient-to-r from-amber-800 to-amber-900">
                      <div className="px-6 py-5">
                        <FeatherDecoration />
                        <div className="flex items-center justify-between">
                          <h3 className="text-xl font-serif leading-6 text-amber-300">{vacancy.title}</h3>
                          <div className="flex space-x-3">
                            <button 
                              onClick={() => handleEditVacancy(vacancy)}
                              className="p-2 text-amber-300 bg-amber-900 rounded-full hover:bg-amber-800"
                            >
                              <Edit className="w-4 h-4" />
                            </button>
                            <button 
                              onClick={() => handleDeleteVacancy(vacancy._id)}
                              className="p-2 text-amber-300 bg-amber-900 rounded-full hover:bg-amber-800"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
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
                    <p className="text-amber-200">No vacancies available. Add one to get started.</p>
                  </li>
                )}
              </ul>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default VacancyList;
