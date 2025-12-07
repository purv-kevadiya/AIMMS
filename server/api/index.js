const express = require('express');
const cors = require('cors');
const http = require('http');
const { Server } = require('socket.io');
const mongoose = require('mongoose');
const multer = require('multer');
const jwt = require('jsonwebtoken');
const path = require('path');
const fs = require('fs');
require('dotenv').config();

// Import Models
const User = require('./models/User');
const Verification = require('./models/Verification');
const { VitalSigns, MedicalReport, Medication, Appointment } = require('./models/HealthRecord');

// Import Services
const openaiService = require('./services/openaiService');
const emailService = require('./services/emailService');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST"]
  }
});

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// File upload configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = 'uploads/';
    if (!fs.existsSync(dir)) fs.mkdirSync(dir);
    cb(null, dir);
  },
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`);
  }
});
const upload = multer({ storage, limits: { fileSize: 10 * 1024 * 1024 } });

// JWT Secret
const JWT_SECRET = process.env.JWT_SECRET || 'aimms-secret-key-2024';

// Auth Middleware
const authMiddleware = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.replace('Bearer ', '');
    if (!token) {
      return res.status(401).json({ success: false, message: 'Authentication required' });
    }
    const decoded = jwt.verify(token, JWT_SECRET);
    const user = await User.findById(decoded.id);
    if (!user) {
      return res.status(401).json({ success: false, message: 'User not found' });
    }
    req.user = user;
    next();
  } catch (error) {
    res.status(401).json({ success: false, message: 'Invalid token' });
  }
};

// MongoDB Connection
const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/AIMMS2O';
    await mongoose.connect(mongoURI);
    console.log('✅ MongoDB Connected');
    console.log(`   Database: ${mongoURI.split('/').pop()}`);
  } catch (error) {
    console.log('⚠️ MongoDB not connected - running in demo mode');
    console.log(`   Error: ${error.message}`);
    console.log('   Note: Registration and data storage will not work without MongoDB');
    console.log('   To fix: Start MongoDB or set MONGODB_URI in .env');
  }
};
connectDB();

// ============================================
// Authentication Routes
// ============================================

app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, password, phone, dateOfBirth, verificationCode } = req.body;

    // Check MongoDB connection
    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({ 
        success: false, 
        message: 'Database not connected. Please start MongoDB or check MONGODB_URI in .env' 
      });
    }

    // Verify code first (email only)
    const verification = await Verification.findOne({
      email: email.trim().toLowerCase(),
      code: verificationCode,
      verified: true
    });

    if (!verification) {
      return res.status(400).json({ success: false, message: 'Please verify your email address first' });
    }

    // Check if user exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ success: false, message: 'Email already registered' });
    }

    // Create user
    try {
    const user = await User.create({ 
      name, 
      email, 
      password, 
      phone, 
      dateOfBirth,
      isVerified: true
    });

      console.log(`\n✅ User registered successfully:`);
      console.log(`   Name: ${user.name}`);
      console.log(`   Email: ${user.email}`);
      console.log(`   Phone: ${user.phone}`);
      console.log(`   ID: ${user._id}\n`);

    // Delete verification record
    await Verification.deleteOne({ _id: verification._id });

    // Generate token
    const token = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: '7d' });

    res.status(201).json({
      success: true,
      token,
        user: { id: user._id, name: user.name, email: user.email, phone: user.phone }
    });
    } catch (dbError) {
      console.error('\n❌ Database error during registration:', dbError.message);
      if (dbError.code === 11000) {
        return res.status(400).json({ success: false, message: 'Email already registered' });
      }
      return res.status(500).json({ 
        success: false, 
        message: 'Registration failed. Please try again.',
        error: process.env.NODE_ENV === 'development' ? dbError.message : undefined
      });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email }).select('+password');
    
    if (!user) {
      return res.status(401).json({ success: false, message: 'Invalid credentials. Please register first.' });
    }

    // Check password
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    // Update last login
    user.lastLogin = new Date();
    await user.save();

    // Generate token
    const token = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: '7d' });

    res.json({
      success: true,
      token,
      user: { id: user._id, name: user.name, email: user.email }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

app.get('/api/auth/me', authMiddleware, async (req, res) => {
  res.json({ success: true, user: req.user });
});

// Send verification code (Email only)
app.post('/api/auth/send-verification', async (req, res) => {
  try {
    const { email } = req.body;
    
    if (!email) {
      return res.status(400).json({ success: false, message: 'Email address is required' });
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      return res.status(400).json({ success: false, message: 'Please enter a valid email address' });
    }

    const code = Math.floor(1000 + Math.random() * 9000).toString();

    // Save verification code (email only)
    await Verification.create({
      email: email.trim().toLowerCase(),
      phone: null,
      code,
      expiresAt: new Date(Date.now() + 10 * 60 * 1000) // 10 minutes
    });

    // Send email OTP
    console.log(`\n📧 SENDING EMAIL OTP TO: ${email}`);
    console.log(`   Code: ${code}\n`);
    
    try {
      const emailResult = await emailService.sendOTPEmail(email.trim(), code);
      
      if (emailResult.success) {
        console.log(`\n✅✅✅ SUCCESS! Email OTP SENT TO: ${email}`);
        console.log(`   Code: ${code}`);
        console.log(`   Message ID: ${emailResult.messageId}`);
        console.log(`   ✅ User should check their email inbox (and spam folder)\n`);

        res.json({ 
          success: true, 
          message: 'Verification code sent to your email. Please check your inbox (and spam folder).',
          emailSent: true
        });
      } else {
        console.error(`\n❌ Email OTP sending FAILED!`);
        console.error(`   Email: ${email}`);
        console.error(`   Error: ${emailResult.message}`);
        if (emailResult.error) {
          console.error(`   Details: ${emailResult.error}`);
        }
        console.log(`\n⚠️  Verification Code (email failed, but code saved): ${code}`);
        console.log(`   Email: ${email} -> Code: ${code}`);
        console.log(`   (Code expires in 10 minutes)`);
        console.log(`\n🔧 To fix: Check server/sms-platform/.env has EMAIL_USER and EMAIL_PASS\n`);

        res.status(500).json({ 
          success: false, 
          message: 'Failed to send verification email. Please check your email configuration.',
          error: emailResult.message
        });
      }
    } catch (emailError) {
      console.error(`\n❌❌❌ Email OTP ERROR: ${emailError.message}`);
      console.error(`   Stack: ${emailError.stack}`);
      console.log(`\n⚠️  Verification Code (email error, but code saved): ${code}`);
      console.log(`   Email: ${email} -> Code: ${code}`);

      res.status(500).json({ 
        success: false, 
        message: 'Failed to send verification email. Please try again later.',
        error: emailError.message
      });
    }
  } catch (error) {
    console.error('Send verification error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
});

// Verify code (Email only)
app.post('/api/auth/verify-code', async (req, res) => {
  try {
    const { email, code } = req.body;
    
    if (!email) {
      return res.status(400).json({ success: false, message: 'Email address is required' });
    }

    if (!code || code.length !== 4) {
      return res.status(400).json({ success: false, message: 'Please enter a valid 4-digit code' });
    }
    
    const verification = await Verification.findOne({ 
      email: email.trim().toLowerCase(),
      code,
      expiresAt: { $gt: new Date() },
      verified: false
    });

    if (!verification) {
      return res.status(400).json({ success: false, message: 'Invalid or expired verification code' });
    }

    verification.verified = true;
    await verification.save();

    console.log(`\n✅ Email verification successful for: ${email}`);
    res.json({ success: true, message: 'Email verified successfully' });
  } catch (error) {
    console.error('Verify code error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
});

// Forgot password
app.post('/api/auth/forgot-password', async (req, res) => {
  try {
    const { email } = req.body;
    const user = await User.findOne({ email });
    
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    // Generate reset token
    const resetToken = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: '1h' });
    
    // For demo, log the token. In production, send email with reset link
    console.log(`\n🔐 Password Reset Token for ${email}:`);
    console.log(`   Token: ${resetToken}`);
    console.log(`   (Token expires in 1 hour)\n`);
    
    res.json({ success: true, message: 'Password reset link sent to your email' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// ============================================
// Health Monitoring Routes
// ============================================

app.get('/api/vitals', (req, res) => {
  const vitals = {
    heartRate: Math.floor(Math.random() * 20) + 65,
    bloodPressure: {
      systolic: Math.floor(Math.random() * 15) + 115,
      diastolic: Math.floor(Math.random() * 10) + 75
    },
    oxygenLevel: Math.floor(Math.random() * 4) + 95,
    temperature: (Math.random() * 0.8 + 97.8).toFixed(1),
    respiratoryRate: Math.floor(Math.random() * 6) + 12,
    timestamp: new Date().toISOString()
  };
  res.json(vitals);
});

app.post('/api/vitals', authMiddleware, async (req, res) => {
  try {
    const vitals = await VitalSigns.create({ ...req.body, user: req.user._id });
    res.status(201).json({ success: true, vitals });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

app.get('/api/vitals/history', authMiddleware, async (req, res) => {
  try {
    const vitals = await VitalSigns.find({ user: req.user._id })
      .sort({ recordedAt: -1 })
      .limit(100);
    res.json({ success: true, vitals });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// ============================================
// AI Doctor Chat Routes
// ============================================

app.post('/api/chat', authMiddleware, async (req, res) => {
  try {
    const { message, doctorType } = req.body;
    
    if (!message) {
      return res.status(400).json({ success: false, message: 'Message is required' });
    }

    const response = await openaiService.chatWithDoctor(message, doctorType);
    res.json({ success: true, response });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// ============================================
// Report Analyzer Routes
// ============================================

app.post('/api/reports/analyze', authMiddleware, upload.single('report'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'No file uploaded' });
    }

    const analysis = await openaiService.analyzeReport(req.file.path);
    res.json({ success: true, analysis });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// ============================================
// Symptom Checker Routes
// ============================================

app.post('/api/symptoms/analyze', authMiddleware, async (req, res) => {
  try {
    const { symptoms } = req.body;
    
    if (!symptoms || !Array.isArray(symptoms)) {
      return res.status(400).json({ success: false, message: 'Symptoms array is required' });
    }

    const analysis = await openaiService.analyzeSymptoms(symptoms);
    res.json({ success: true, analysis });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// ============================================
// Drug Interaction Routes
// ============================================

app.post('/api/drug-interactions', authMiddleware, async (req, res) => {
  try {
    const { medications } = req.body;
    
    if (!medications || !Array.isArray(medications)) {
      return res.status(400).json({ success: false, message: 'Medications array is required' });
    }

    const interactions = await openaiService.checkDrugInteractions(medications);
    res.json({ success: true, interactions });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// ============================================
// Mental Health Routes
// ============================================

app.post('/api/mental-health/chat', authMiddleware, async (req, res) => {
  try {
    const { message } = req.body;
    
    if (!message) {
      return res.status(400).json({ success: false, message: 'Message is required' });
    }

    const response = await openaiService.mentalHealthChat(message);
    res.json({ success: true, response });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// ============================================
// Appointments Routes
// ============================================

app.get('/api/appointments', authMiddleware, async (req, res) => {
  try {
    const appointments = await Appointment.find({ user: req.user._id })
      .sort({ date: -1 });
    res.json({ success: true, appointments });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

app.post('/api/appointments', authMiddleware, async (req, res) => {
  try {
    const appointment = await Appointment.create({ ...req.body, user: req.user._id });
    res.status(201).json({ success: true, appointment });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// ============================================
// Medications Routes
// ============================================

app.get('/api/medications', authMiddleware, async (req, res) => {
  try {
    const medications = await Medication.find({ user: req.user._id });
    res.json({ success: true, medications });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

app.post('/api/medications', authMiddleware, async (req, res) => {
  try {
    const medication = await Medication.create({ ...req.body, user: req.user._id });
    res.status(201).json({ success: true, medication });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// ============================================
// Health Records Routes
// ============================================

app.get('/api/health-records', authMiddleware, async (req, res) => {
  try {
    const records = await MedicalReport.find({ user: req.user._id })
      .sort({ date: -1 });
    res.json({ success: true, records });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

app.post('/api/health-records', authMiddleware, upload.single('document'), async (req, res) => {
  try {
    const record = await MedicalReport.create({ 
      ...req.body, 
      user: req.user._id,
      filePath: req.file?.path 
    });
    res.status(201).json({ success: true, record });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// ============================================
// Lab Booking Routes
// ============================================

app.get('/api/labs/nearby', (req, res) => {
  // Mock data - replace with actual lab API
  const labs = [
    { id: 1, name: 'Apollo Diagnostics', address: '123 Main St', distance: '2.5 km', rating: 4.5 },
    { id: 2, name: 'Thyrocare', address: '456 Park Ave', distance: '3.2 km', rating: 4.3 },
    { id: 3, name: 'Dr. Lal PathLabs', address: '789 Oak Rd', distance: '4.1 km', rating: 4.7 }
  ];
  res.json({ success: true, labs });
});

app.post('/api/labs/book', authMiddleware, async (req, res) => {
  const booking = {
    id: `LAB-${Date.now()}`,
    ...req.body,
    user: req.user._id,
    status: 'confirmed',
    createdAt: new Date()
  };
  res.json({ success: true, booking });
});

// ============================================
// Telemedicine Routes
// ============================================

app.get('/api/doctors/available', (req, res) => {
  // Mock data - replace with actual doctor API
  const doctors = [
    { id: 1, name: 'Dr. Smith', specialty: 'Cardiologist', available: true, rating: 4.8 },
    { id: 2, name: 'Dr. Johnson', specialty: 'General Physician', available: true, rating: 4.6 },
    { id: 3, name: 'Dr. Williams', specialty: 'Pediatrician', available: false, rating: 4.9 }
  ];
  res.json({ success: true, doctors });
});

app.post('/api/telemedicine/book', authMiddleware, async (req, res) => {
  const booking = {
    id: `TM-${Date.now()}`,
    ...req.body,
    user: req.user._id,
    status: 'scheduled',
    createdAt: new Date()
  };
  res.json({ success: true, booking });
});

// ============================================
// Insurance Routes
// ============================================

app.get('/api/insurance/policies', authMiddleware, (req, res) => {
  // Mock data
  const policies = [
    { id: 1, provider: 'Health Insurance Co', policyNumber: 'HI-123456', coverage: 'Comprehensive' },
    { id: 2, provider: 'MediCare Plus', policyNumber: 'MP-789012', coverage: 'Basic' }
  ];
  res.json({ success: true, policies });
});

app.post('/api/insurance/claim', authMiddleware, (req, res) => {
  const claim = {
    id: `CLM-${Date.now()}`,
    ...req.body,
    status: 'submitted',
    createdAt: new Date()
  };
  res.json({ success: true, claim });
});

// ============================================
// Socket.io for Real-time Updates
// ============================================

io.on('connection', (socket) => {
  console.log('🔌 Client connected:', socket.id);
  
  // Real-time vitals
  const vitalInterval = setInterval(() => {
    socket.emit('vitals-update', {
      heartRate: Math.floor(Math.random() * 20) + 65,
      bloodPressure: { systolic: Math.floor(Math.random() * 15) + 115, diastolic: Math.floor(Math.random() * 10) + 75 },
      oxygenLevel: Math.floor(Math.random() * 4) + 95,
      temperature: (Math.random() * 0.8 + 97.8).toFixed(1)
    });
  }, 5000);

  socket.on('disconnect', () => {
    console.log('🔌 Client disconnected:', socket.id);
    clearInterval(vitalInterval);
  });
});

// ============================================
// Error Handling
// ============================================

app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({ success: false, message: 'Internal server error' });
});

// ============================================
// Start Server
// ============================================

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`
╔═══════════════════════════════════════════════════╗
║                                                   ║
║     🚀 AIMMS Server Running                       ║
║     Port: ${PORT.toString().padEnd(40)}║
║     Environment: ${(process.env.NODE_ENV || 'development').padEnd(35)}║
║                                                   ║
╚═══════════════════════════════════════════════════╝
  `);
});

module.exports = app;
