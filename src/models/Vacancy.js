// src/models/Vacancy.js
import mongoose from 'mongoose';

const VacancySchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please provide a job title'],
    maxlength: [100, 'Job title cannot be more than 100 characters']
  },
  department: {
    type: String,
    required: [true, 'Please provide a department'],
    maxlength: [50, 'Department cannot be more than 50 characters']
  },
  location: {
    type: String,
    required: [true, 'Please provide a location'],
    maxlength: [50, 'Location cannot be more than 50 characters']
  },
  experience: {
    type: String,
    required: [true, 'Please provide experience requirements'],
    maxlength: [50, 'Experience field cannot be more than 50 characters']
  },
  description: {
    type: String,
    required: [true, 'Please provide a job description'],
    maxlength: [1000, 'Description cannot be more than 1000 characters']
  },
  requirements: {
    type: String,
    required: [true, 'Please provide job requirements'],
    maxlength: [1000, 'Requirements cannot be more than 1000 characters']
  },
  contactEmail: {
    type: String,
    required: [true, 'Please provide a contact email'],
    match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email address']
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Check if model already exists to prevent overwriting during hot reloads
const Vacancy = mongoose.models.Vacancy || mongoose.model('Vacancy', VacancySchema);

export default Vacancy;