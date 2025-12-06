const mongoose = require('mongoose');

const vitalSignsSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  heartRate: Number,
  bloodPressure: {
    systolic: Number,
    diastolic: Number
  },
  oxygenLevel: Number,
  temperature: Number,
  respiratoryRate: Number,
  glucoseLevel: Number,
  weight: Number,
  steps: Number,
  caloriesBurned: Number,
  sleepHours: Number,
  recordedAt: {
    type: Date,
    default: Date.now
  },
  source: {
    type: String,
    enum: ['manual', 'device', 'wearable'],
    default: 'manual'
  }
});

const medicalReportSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  type: {
    type: String,
    enum: ['blood_test', 'imaging', 'ecg', 'prescription', 'discharge_summary', 'other'],
    required: true
  },
  title: String,
  date: Date,
  hospital: String,
  doctor: String,
  fileUrl: String,
  fileName: String,
  fileSize: Number,
  aiAnalysis: {
    summary: String,
    findings: [{
      parameter: String,
      value: String,
      normalRange: String,
      status: String,
      interpretation: String
    }],
    recommendations: [{
      priority: String,
      title: String,
      description: String
    }],
    aiInsights: String,
    analyzedAt: Date
  },
  tags: [String],
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const medicationSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  name: {
    type: String,
    required: true
  },
  dosage: String,
  frequency: String,
  times: [String],
  category: String,
  prescribedBy: String,
  startDate: Date,
  endDate: Date,
  instructions: String,
  refillReminder: Boolean,
  remainingDays: Number,
  isActive: {
    type: Boolean,
    default: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const appointmentSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  doctorName: String,
  specialty: String,
  hospital: String,
  date: Date,
  time: String,
  type: {
    type: String,
    enum: ['in_person', 'video', 'phone'],
    default: 'in_person'
  },
  status: {
    type: String,
    enum: ['scheduled', 'completed', 'cancelled', 'rescheduled'],
    default: 'scheduled'
  },
  notes: String,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const VitalSigns = mongoose.model('VitalSigns', vitalSignsSchema);
const MedicalReport = mongoose.model('MedicalReport', medicalReportSchema);
const Medication = mongoose.model('Medication', medicationSchema);
const Appointment = mongoose.model('Appointment', appointmentSchema);

module.exports = { VitalSigns, MedicalReport, Medication, Appointment };

