// src/models/ProjectInquiry.js
import mongoose from 'mongoose';

const projectInquirySchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true
  },
  contactDetails: {
    email: {
      type: String,
      required: [true, 'Email is required'],
      trim: true
    },
    phone: {
      type: String,
      trim: true
    }
  },
  enquiry: {
    type: String,
    required: [true, 'Project enquiry is required'],
    trim: true
  },
  socialMediaHandles: {
    instagram: {
      type: String,
      trim: true
    },
    twitter: {
      type: String,
      trim: true
    },
    linkedin: {
      type: String,
      trim: true
    },
    other: {
      type: String,
      trim: true
    }
  },
  bestWorkLinks: [{
    type: String,
    trim: true
  }],
  budget: {
    type: String,
    required: [true, 'Budget is required'],
    trim: true
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
}, { timestamps: true });

const ProjectInquiry = mongoose.models.ProjectInquiry || mongoose.model('ProjectInquiry', projectInquirySchema);

export default ProjectInquiry;
