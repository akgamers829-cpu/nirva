
const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  mobile: { type: String, required: true },
  dateOfBirth: { type: Date },
  role: { type: String, enum: ['user', 'doctor', 'hr'], default: 'user' },
  therapyType: { type: String },
  sessionMode: { type: String },
  selectedProvider: { type: String },
  concerns: { type: String },
  preferredTime: { type: String },
  emergencyContact: { type: String },
  emergencyPhone: { type: String },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('User', UserSchema);
