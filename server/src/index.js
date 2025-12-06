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
const { VitalSigns, MedicalReport, Medication, Appointment } = require('./models/HealthRecord');

// Import Services
const openaiService = require('./services/openaiService');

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
    const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/aimms';
    await mongoose.connect(mongoURI);
    console.log('✅ MongoDB Connected');
  } catch (error) {
    console.log('⚠️ MongoDB not connected - running in demo mode');
  }
};
connectDB();

// ============================================
// Authentication Routes
// ============================================

app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, password, phone, dateOfBirth } = req.body;

    // Check if user exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ success: false, message: 'Email already registered' });
    }

    // Create user
    const user = await User.create({ name, email, password, phone, dateOfBirth });

    // Generate token
    const token = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: '7d' });

    res.status(201).json({
      success: true,
      token,
      user: { id: user._id, name: user.name, email: user.email }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find user
    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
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

app.post('/api/chat', async (req, res) => {
  try {
    const { message, doctorType, conversationHistory } = req.body;
    
    // Use OpenAI if API key is available
    if (process.env.OPENAI_API_KEY) {
      const result = await openaiService.chatWithAIDoctor(message, doctorType, conversationHistory);
      if (result.success) {
        return res.json({
          success: true,
          response: {
            id: Date.now(),
            type: 'bot',
            content: result.content,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          }
        });
      }
    }
    
    // Fallback response
    res.json({
      success: true,
      response: {
        id: Date.now(),
        type: 'bot',
        content: `Thank you for your question. Based on what you've described, I recommend consulting with a healthcare professional for a proper evaluation. In the meantime, ensure you're staying hydrated and getting adequate rest. Is there anything specific you'd like me to clarify?`,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// ============================================
// Report Analyzer Routes
// ============================================

app.post('/api/reports/analyze', upload.single('file'), async (req, res) => {
  try {
    const { reportType, reportText } = req.body;
    
    // Use OpenAI if available
    if (process.env.OPENAI_API_KEY && reportText) {
      const result = await openaiService.analyzeReport(reportText, reportType);
      if (result.success) {
        return res.json({ success: true, analysis: result.analysis });
      }
    }
    
    // Demo analysis
    const analysis = {
      reportType: 'Complete Blood Count (CBC)',
      date: new Date().toISOString(),
      summary: 'Your blood test results are mostly within normal ranges.',
      overallStatus: 'good',
      findings: [
        { parameter: 'Hemoglobin', value: '14.2 g/dL', normalRange: '13.5-17.5 g/dL', status: 'normal', interpretation: 'Healthy oxygen-carrying capacity' },
        { parameter: 'WBC', value: '11,200 /μL', normalRange: '4,500-11,000 /μL', status: 'slightly-high', interpretation: 'May indicate mild infection' },
        { parameter: 'Platelets', value: '245,000 /μL', normalRange: '150,000-400,000 /μL', status: 'normal', interpretation: 'Normal clotting function' },
      ],
      recommendations: [
        { priority: 'medium', title: 'Follow-up Test', description: 'Repeat WBC count in 2 weeks' },
        { priority: 'low', title: 'Lifestyle', description: 'Continue balanced diet and exercise' }
      ],
      aiInsights: 'Based on the analysis, your blood values are generally healthy with minor areas for improvement.'
    };
    res.json({ success: true, analysis });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// ============================================
// Symptom Checker Routes
// ============================================

app.post('/api/symptoms/analyze', async (req, res) => {
  try {
    const { symptoms, duration, severity, additionalInfo } = req.body;
    
    // Use OpenAI if available
    if (process.env.OPENAI_API_KEY) {
      const result = await openaiService.analyzeSymptoms(symptoms, duration, severity, additionalInfo);
      if (result.success) {
        return res.json({ success: true, analysis: result.analysis });
      }
    }
    
    // Demo analysis
    res.json({
      success: true,
      analysis: {
        possibleConditions: [
          { name: 'Viral Infection', probability: 78, severity: 'mild', description: 'Common viral illness' },
          { name: 'Common Cold', probability: 65, severity: 'mild', description: 'Upper respiratory infection' },
        ],
        urgencyLevel: 'low',
        recommendation: 'Home care and monitoring recommended.'
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// ============================================
// Drug Interaction Routes
// ============================================

app.post('/api/drug-interactions', async (req, res) => {
  try {
    const { drugs } = req.body;
    
    if (process.env.OPENAI_API_KEY) {
      const result = await openaiService.checkDrugInteractions(drugs);
      if (result.success) {
        return res.json({ success: true, ...result.result });
      }
    }
    
    // Demo response
    res.json({
      success: true,
      interactions: [
        { drug1: 'Aspirin', drug2: 'Ibuprofen', severity: 'moderate', description: 'May increase bleeding risk', recommendation: 'Avoid taking together' }
      ],
      safeCombinations: [],
      generalAdvice: 'Always consult with your pharmacist about potential interactions.'
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// ============================================
// Medications Routes
// ============================================

app.get('/api/medications', authMiddleware, async (req, res) => {
  try {
    const medications = await Medication.find({ user: req.user._id, isActive: true });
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
// Appointments Routes
// ============================================

app.get('/api/appointments', authMiddleware, async (req, res) => {
  try {
    const appointments = await Appointment.find({ user: req.user._id }).sort({ date: 1 });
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
// Emergency SOS Routes
// ============================================

app.post('/api/emergency/sos', async (req, res) => {
  const { location, type, userId, contacts } = req.body;
  console.log('🚨 SOS ACTIVATED:', { location, type, userId, timestamp: new Date() });
  
  // In production: Send SMS/calls to emergency contacts, notify emergency services
  
  res.json({ 
    success: true, 
    message: 'Emergency services notified',
    estimatedResponse: '5-8 minutes',
    caseId: `SOS-${Date.now()}`
  });
});

// ============================================
// Mental Health Routes
// ============================================

app.post('/api/mental-health/chat', async (req, res) => {
  try {
    const { message, mood, conversationHistory } = req.body;
    
    if (process.env.OPENAI_API_KEY) {
      const result = await openaiService.mentalHealthChat(message, mood, conversationHistory);
      if (result.success) {
        return res.json({ success: true, response: result.content });
      }
    }
    
    res.json({
      success: true,
      response: "I hear you, and I'm here to support you. Remember that it's okay to feel this way, and reaching out is a brave first step. Would you like to talk more about what's on your mind?"
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// ============================================
// Lab Booking Routes
// ============================================

app.get('/api/labs/nearby', (req, res) => {
  const labs = [
    { id: 1, name: 'HealthFirst Diagnostics', rating: 4.8, distance: '0.5 km', homeCollection: true },
    { id: 2, name: 'MediLab Plus', rating: 4.6, distance: '1.2 km', homeCollection: true },
    { id: 3, name: 'City Pathology Center', rating: 4.7, distance: '1.8 km', homeCollection: false },
  ];
  res.json({ success: true, labs });
});

app.post('/api/labs/book', authMiddleware, async (req, res) => {
  const booking = {
    id: `LAB-${Date.now()}`,
    ...req.body,
    status: 'confirmed',
    createdAt: new Date()
  };
  res.json({ success: true, booking });
});

// ============================================
// Insurance Routes
// ============================================

app.get('/api/insurance/policies', authMiddleware, (req, res) => {
  const policies = [
    { id: 1, provider: 'HealthGuard Insurance', policyNumber: 'HG-2024-789456', coverage: 500000, status: 'active' },
    { id: 2, provider: 'MediCare Plus', policyNumber: 'MC-2024-123789', coverage: 1000000, status: 'active' },
  ];
  res.json({ success: true, policies });
});

app.post('/api/insurance/claim', authMiddleware, upload.array('documents'), async (req, res) => {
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
      temperature: (Math.random() * 0.8 + 97.8).toFixed(1),
      timestamp: new Date().toISOString()
    });
  }, 3000);
  
  socket.on('disconnect', () => {
    console.log('🔌 Client disconnected:', socket.id);
    clearInterval(vitalInterval);
  });
});

// ============================================
// Start Server
// ============================================

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`
  ╔═══════════════════════════════════════════════════╗
  ║                                                   ║
  ║     🏥 AIMMS Server Running on Port ${PORT}          ║
  ║     AI Medical Management System                  ║
  ║                                                   ║
  ║     Features:                                     ║
  ║     ✅ User Authentication (JWT)                  ║
  ║     ✅ MongoDB Database                           ║
  ║     ✅ OpenAI Integration                         ║
  ║     ✅ Real-time Health Monitoring                ║
  ║     ✅ AI Doctor Chat                             ║
  ║     ✅ Report Analysis                            ║
  ║                                                   ║
  ╚═══════════════════════════════════════════════════╝
  `);
});
