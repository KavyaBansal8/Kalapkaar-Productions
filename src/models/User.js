// src/models/User.js
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

// Check if the model is already defined to prevent recompilation errors
const UserSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide a name'],
  },
  email: {
    type: String,
    required: [true, 'Please provide an email'],
    unique: true,
  },
  password: {
    type: String,
    required: function() {
      return this.authType === 'credentials';
    },
  },
  authType: {
    type: String,
    enum: ['credentials', 'google', 'github'],
    default: 'credentials',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// Add the comparePassword method
UserSchema.methods.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

// Prevent model recompilation warning in development
const User = mongoose.models.User || mongoose.model('User', UserSchema);

export default User;