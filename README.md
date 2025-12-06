# AIMMS
🏥 Comprehensive AI-Powered Healthcare Platform. 24/7 Health Monitoring • AI Doctor Consultations • Telemedicine • Smart Medical Analysis

# AIMMS - AI Medical Management System

🏥 Comprehensive AI-Powered Healthcare Platform</h3>
24/7 Health Monitoring • AI Doctor Consultations • Telemedicine • Smart Medical Analysis</p>

## ✨ Features Overview

### 🩺 Core Healthcare Features

| Feature | Description |
|---------|-------------|
| **Live Health Monitor** | Real-time 24/7 vital signs tracking with WebSocket updates |
| **AI Report Analyzer** | Upload any medical report for instant AI-powered analysis |
| **AI Doctor Chat** | Consult with 8 specialized AI doctors anytime |
| **Symptom Checker** | Describe symptoms and get AI-powered diagnosis suggestions |
| **Smart Medications** | Track medications with intelligent reminders |

### 🆕 New Features

| Feature | Description |
|---------|-------------|
| **📹 Telemedicine** | HD video consultations with real doctors |
| **🔬 Lab Booking** | Book lab tests with home collection |
| **🛡️ Insurance Claims** | AI-assisted claim filing and tracking |
| **👤 User Authentication** | Secure JWT-based login/register |
| **🤖 OpenAI Integration** | Real AI responses powered by GPT-4 |
| **💾 MongoDB Database** | Persistent data storage |

### 🌟 Additional Features

| Feature | Description |
|---------|-------------|
| **Drug Interaction Checker** | Check for medication conflicts |
| **Emergency SOS** | One-click emergency alerts with location sharing |
| **Mental Health Support** | Mood tracking and AI wellness companion |
| **Health Records (EHR)** | Secure storage for all medical documents |
| **Nutrition Planner** | AI-personalized meal plans and tracking |
| **Vaccination Tracker** | Never miss important vaccines |
| **First Aid Guide** | Emergency instructions with AI assistance |

---

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- MongoDB (optional - runs in demo mode without it)
- OpenAI API Key (optional - for real AI responses)

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/aimms.git
cd aimms

# Install all dependencies
npm run install:all

# Start development servers
npm run dev
```

### Environment Variables

Create `server/.env` file:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/aimms
JWT_SECRET=your-super-secret-jwt-key
OPENAI_API_KEY=your-openai-api-key
```

### Access the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000

---

## 📁 Project Structure

```
aimms/
├── client/                     # React Frontend
│   ├── public/
│   ├── src/
│   │   ├── components/         # Reusable components
│   │   │   ├── Sidebar.js
│   │   │   └── Sidebar.css
│   │   ├── pages/              # 19 Feature Pages
│   │   │   ├── Dashboard.js
│   │   │   ├── HealthMonitor.js
│   │   │   ├── ReportAnalyzer.js
│   │   │   ├── AIDoctors.js
│   │   │   ├── Telemedicine.js     # NEW
│   │   │   ├── LabBooking.js       # NEW
│   │   │   ├── InsuranceClaim.js   # NEW
│   │   │   ├── Login.js            # NEW
│   │   │   ├── Register.js         # NEW
│   │   │   └── ... (more pages)
│   │   ├── App.js
│   │   └── index.css
│   └── package.json
│
├── server/                     # Node.js Backend
│   ├── src/
│   │   ├── models/             # MongoDB Models
│   │   │   ├── User.js
│   │   │   └── HealthRecord.js
│   │   ├── services/           # Business Logic
│   │   │   └── openaiService.js
│   │   └── index.js            # Main Server
│   └── package.json
│
├── package.json                # Root config
└── README.md
```

---

## 🔌 API Endpoints

### Authentication
```
POST /api/auth/register    # Create new account
POST /api/auth/login       # Login
GET  /api/auth/me          # Get current user (protected)
```

### Health Monitoring
```
GET  /api/vitals           # Get real-time vitals
POST /api/vitals           # Record vitals (protected)
GET  /api/vitals/history   # Get vitals history (protected)
```

### AI Services
```
POST /api/chat             # Chat with AI doctor
POST /api/reports/analyze  # Analyze medical report
POST /api/symptoms/analyze # Analyze symptoms
POST /api/drug-interactions # Check drug interactions
POST /api/mental-health/chat # Mental health support
```

### Appointments & Bookings
```
GET  /api/appointments     # Get appointments (protected)
POST /api/appointments     # Create appointment (protected)
GET  /api/labs/nearby      # Get nearby labs
POST /api/labs/book        # Book lab test (protected)
```

### Insurance
```
GET  /api/insurance/policies  # Get policies (protected)
POST /api/insurance/claim     # File claim (protected)
```

### Emergency
```
POST /api/emergency/sos    # Trigger emergency SOS
```

---

## 🔒 Security Features

- 🔐 JWT-based authentication
- 🔑 Password hashing with bcrypt
- 🛡️ Protected API routes
- 📝 Input validation
- 🔒 CORS protection

---

## 🤖 AI Capabilities

When OpenAI API key is configured:

- **AI Doctor Chat**: Natural conversations with specialized AI doctors
- **Report Analysis**: Automatic extraction and interpretation of medical reports
- **Symptom Analysis**: AI-powered symptom checker with probability scores
- **Drug Interactions**: Intelligent drug interaction checking
- **Mental Health**: Empathetic AI wellness companion

---

## 📱 Pages & Features

| # | Page | Route | Description |
|---|------|-------|-------------|
| 1 | Dashboard | `/` | Health overview, quick actions |
| 2 | Health Monitor | `/health-monitor` | Live vital signs |
| 3 | Report Analyzer | `/report-analyzer` | AI report analysis |
| 4 | AI Doctors | `/ai-doctors` | Chat with AI doctors |
| 5 | Telemedicine | `/telemedicine` | Video consultations |
| 6 | Symptom Checker | `/symptom-checker` | AI symptom analysis |
| 7 | Lab Booking | `/lab-booking` | Book lab tests |
| 8 | Medications | `/medications` | Medication tracking |
| 9 | Drug Checker | `/drug-interaction` | Drug interactions |
| 10 | Health Records | `/health-records` | Medical documents |
| 11 | Insurance | `/insurance` | Insurance claims |
| 12 | Mental Health | `/mental-health` | Mood & wellness |
| 13 | Nutrition | `/nutrition` | Diet planning |
| 14 | Vaccinations | `/vaccinations` | Vaccine tracking |
| 15 | First Aid | `/first-aid` | Emergency guides |
| 16 | Emergency SOS | `/emergency` | Emergency help |
| 17 | Login | `/login` | User login |
| 18 | Register | `/register` | Create account |

---

## 🎨 Design System

- **Theme**: Modern dark theme with teal accents
- **Fonts**: Outfit (headings), Plus Jakarta Sans (body)
- **Icons**: Lucide React
- **Charts**: Recharts
- **Animations**: Framer Motion + CSS animations

---

## 📦 Tech Stack

### Frontend
- React 18 with Hooks
- React Router v6
- Recharts for data visualization
- Lucide React icons
- Framer Motion animations
- Axios for API calls
- Socket.io client for real-time

### Backend
- Node.js + Express
- MongoDB + Mongoose
- JWT authentication
- Socket.io for WebSocket
- Multer for file uploads
- OpenAI GPT-4 integration

---

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

---

## ⚠️ Disclaimer

**AIMMS is for informational purposes only and should not be considered medical advice.** Always consult with qualified healthcare professionals for medical decisions. In emergencies, call your local emergency services immediately.

  <p>Made with ❤️ for better healthcare</p>
  <p>© 2024 AIMMS - AI Medical Management System</p
