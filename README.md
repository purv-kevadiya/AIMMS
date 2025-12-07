# 🏥 AIMMS - AI Medical Management System

## 📖 About AIMMS

**AIMMS (AI Medical Management System)** is a comprehensive, AI-powered healthcare platform designed to revolutionize personal health management. Built with modern web technologies, AIMMS provides users with intelligent health monitoring, AI doctor consultations, medical report analysis, and a complete suite of healthcare management tools.

### 🎯 Core Mission

AIMMS aims to make healthcare accessible, intelligent, and user-friendly by leveraging artificial intelligence to provide personalized medical insights, real-time health monitoring, and comprehensive health management tools - all in one platform.

---

## ✨ Key Features

### 🤖 AI-Powered Features
- **AI Doctor Chat** - Natural language conversations with specialized AI doctors
- **Report Analyzer** - Automatic extraction and interpretation of medical reports using AI
- **Symptom Checker** - AI-powered symptom analysis with probability scores
- **Drug Interaction Checker** - Intelligent drug interaction detection
- **Mental Health Support** - Empathetic AI wellness companion

### 📊 Health Monitoring
- **Real-time Vital Signs** - Heart rate, blood pressure, temperature, oxygen levels
- **Health Dashboard** - Comprehensive health overview with trends
- **Health Records (EHR)** - Secure storage for all medical documents
- **Vaccination Tracker** - Never miss important vaccines

### 🏥 Healthcare Services
- **Telemedicine** - Video consultations with doctors
- **Lab Booking** - Book lab tests online
- **Medication Management** - Track medications and set reminders
- **Appointment Scheduling** - Manage doctor appointments
- **Insurance Claims** - File and track insurance claims

### 🚨 Emergency & Safety
- **Emergency SOS** - One-click emergency alerts with location sharing
- **First Aid Guide** - Emergency instructions with AI assistance

### 🍎 Wellness & Lifestyle
- **Nutrition Planner** - AI-personalized meal plans and tracking
- **Mental Health Tracking** - Mood tracking and wellness support

---

## 🏗️ Project Structure

```
AIMMS 2.O/
├── client/                          # Frontend (React Application)
│   ├── public/                      # Static assets
│   ├── src/
│   │   ├── components/             # Reusable React components
│   │   │   ├── Sidebar.js          # Navigation sidebar
│   │   │   └── Sidebar.css
│   │   ├── pages/                  # Application pages
│   │   │   ├── Dashboard.js        # Main dashboard
│   │   │   ├── Login.js            # User login
│   │   │   ├── Register.js          # User registration
│   │   │   ├── HealthMonitor.js    # Health monitoring
│   │   │   ├── ReportAnalyzer.js   # AI report analysis
│   │   │   ├── AIDoctors.js        # AI doctor chat
│   │   │   └── ... (15+ more pages)
│   │   ├── App.js                  # Main app component
│   │   └── index.js                # Entry point
│   └── package.json
│
├── server/                          # Backend (Node.js/Express)
│   ├── api/                        # API Routes & Controllers
│   │   ├── index.js                # Main server file
│   │   ├── models/                 # Database models
│   │   │   ├── User.js             # User model
│   │   │   ├── Verification.js    # OTP verification model
│   │   │   └── HealthRecord.js     # Health records model
│   │   └── services/               # Business logic services
│   │       ├── emailService.js     # Email OTP service
│   │       └── openaiService.js    # OpenAI integration
│   │
│   ├── sms-platform/               # SMS/OTP Platform
│   │   ├── src/
│   │   │   ├── services/           # SMS providers
│   │   │   │   ├── email-to-sms.js # Email-to-SMS provider
│   │   │   │   ├── console-display.js
│   │   │   │   └── ... (other providers)
│   │   │   └── index.js            # SMS platform server
│   │   ├── .env                    # SMS platform config
│   │   └── package.json
│   │
│   ├── database/                    # Database scripts
│   │   ├── init-database.js        # MongoDB initialization
│   │   └── setup-database.bat      # Windows setup script
│   │
│   ├── config/                      # Configuration files
│   ├── utils/                       # Utility functions
│   ├── .env                         # Server environment variables
│   └── package.json
│
├── assets/                          # Project assets
├── package.json                     # Root package.json
├── README.md                        # This file
└── START.md                         # Quick start guide
```

---

## 🚀 Quick Start

See **[START.md](./START.md)** for detailed setup instructions.

### Quick Commands

```bash
# Install all dependencies
npm run install:all

# Start development servers
npm run dev

# Start only frontend
npm run client

# Start only backend
npm run server

# Initialize database
npm run init-db
```

---

## 📋 Prerequisites

- **Node.js** 18+ 
- **MongoDB** (optional - app runs in demo mode without it)
- **OpenAI API Key** (optional - for real AI responses)
- **Gmail Account** (for OTP via email)

---

## ⚙️ Configuration

### Server Configuration (`server/.env`)

```env
# Server
PORT=5000
NODE_ENV=development

# Database
MONGODB_URI=mongodb://localhost:27017/AIMMS2O

# Security
JWT_SECRET=your-super-secret-jwt-key

# AI Services
OPENAI_API_KEY=your-openai-api-key

# SMS Platform
SMS_API_URL=http://localhost:3001
```

### SMS Platform Configuration (`server/sms-platform/.env`)

```env
# Email-to-SMS (for OTP)
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_gmail_app_password
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
```

---

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/send-verification` - Send OTP
- `POST /api/auth/verify-code` - Verify OTP
- `GET /api/auth/me` - Get current user

### Health Monitoring
- `GET /api/vitals` - Get real-time vitals
- `POST /api/vitals` - Record vitals
- `GET /api/vitals/history` - Get vitals history

### AI Services
- `POST /api/chat` - Chat with AI doctor
- `POST /api/reports/analyze` - Analyze medical report
- `POST /api/symptoms/analyze` - Analyze symptoms

### More endpoints available - see API documentation

---

## 🛠️ Tech Stack

### Frontend
- **React 18** - UI framework
- **React Router v6** - Routing
- **Recharts** - Data visualization
- **Lucide React** - Icons
- **Axios** - HTTP client
- **Socket.io Client** - Real-time updates

### Backend
- **Node.js** - Runtime
- **Express** - Web framework
- **MongoDB + Mongoose** - Database
- **JWT** - Authentication
- **Socket.io** - WebSocket
- **Nodemailer** - Email service
- **OpenAI API** - AI integration

### SMS Platform
- **Express** - SMS API server
- **Nodemailer** - Email-to-SMS
- **Multiple SMS Providers** - Fast2SMS, MSG91, etc.

---

## 🔒 Security Features

- ✅ JWT-based authentication
- ✅ Password hashing with bcrypt
- ✅ Protected API routes
- ✅ Input validation
- ✅ CORS protection
- ✅ Secure OTP delivery

---

## 📱 Available Pages

| Page | Route | Description |
|------|-------|-------------|
| Dashboard | `/` | Health overview & quick actions |
| Login | `/login` | User authentication |
| Register | `/register` | Create new account |
| Health Monitor | `/health-monitor` | Real-time vital signs |
| Report Analyzer | `/report-analyzer` | AI report analysis |
| AI Doctors | `/ai-doctors` | Chat with AI doctors |
| Telemedicine | `/telemedicine` | Video consultations |
| Lab Booking | `/lab-booking` | Book lab tests |
| Medications | `/medications` | Medication tracking |
| Drug Interaction | `/drug-interaction` | Check drug interactions |
| Health Records | `/health-records` | Medical documents |
| Insurance | `/insurance` | Insurance claims |
| Mental Health | `/mental-health` | Mood & wellness |
| Nutrition | `/nutrition` | Diet planning |
| Vaccinations | `/vaccinations` | Vaccine tracking |
| First Aid | `/first-aid` | Emergency guides |
| Emergency SOS | `/emergency` | Emergency help |

---

## 🧪 Testing

### Test Email OTP
```bash
cd server
node test-email-otp.js your-email@gmail.com
```

### Test SMS Platform
```bash
cd server/sms-platform
npm start
```

---

## 📚 Documentation

- **[START.md](./START.md)** - Quick start guide
- **[server/sms-platform/README.md](./server/sms-platform/README.md)** - SMS platform docs
- **[server/database/README.md](./server/database/README.md)** - Database setup

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

---

## 📄 License

MIT License - See LICENSE file for details

---

## 👥 Authors

**AIMMS Development Team**

---

## 🙏 Acknowledgments

- OpenAI for AI capabilities
- MongoDB for database
- All open-source contributors

---

## 📞 Support

For issues and questions, please open an issue on GitHub.

---

**Built with ❤️ for better healthcare management**
