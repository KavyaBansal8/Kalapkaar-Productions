// src/models/Applicant.js
import mongoose from 'mongoose';

const ApplicantSchema = new mongoose.Schema({
  fullName: {
    type: String,
    required: [true, 'Please provide your full name'],
    maxlength: [100, 'Name cannot be more than 100 characters']
  },
  email: {
    type: String,
    required: [true, 'Please provide your email'],
    match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email address']
  },
  phone: {
    type: String,
    required: [true, 'Please provide your phone number']
  },
  experience: {
    type: String,
    required: [true, 'Please provide your experience']
  },
  coverLetter: {
    type: String,
    required: [true, 'Please provide a cover letter']
  },
  resumeUrl: {
    type: String,
    required: [true, 'Resume is required']
  },
  vacancy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Vacancy',
    required: [true, 'Vacancy information is required']
  },
  vacancyTitle: {
    type: String,
    required: [true, 'Vacancy title is required']
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const Applicant = mongoose.models.Applicant || mongoose.model('Applicant', ApplicantSchema);

export default Applicant;
