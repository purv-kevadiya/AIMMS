# 📁 AIMMS Project Structure

## 🏗️ Complete Directory Structure

```
AIMMS 2.O/
│
├── client/                          # Frontend Application (React)
│   ├── public/                     # Static assets
│   │   └── index.html
│   ├── src/
│   │   ├── components/            # Reusable components
│   │   │   ├── Sidebar.js
│   │   │   └── Sidebar.css
│   │   ├── pages/                 # Application pages (19 pages)
│   │   │   ├── Dashboard.js       # Main dashboard
│   │   │   ├── Login.js           # User login
│   │   │   ├── Register.js       # User registration
│   │   │   ├── HealthMonitor.js   # Health monitoring
│   │   │   ├── ReportAnalyzer.js  # AI report analysis
│   │   │   ├── AIDoctors.js       # AI doctor chat
│   │   │   └── ... (15+ more pages)
│   │   ├── App.js                 # Main app component
│   │   ├── App.css                # Global styles
│   │   ├── index.js               # Entry point
│   │   └── index.css              # Base styles
│   ├── package.json
│   └── build/                     # Production build (generated)
│
├── server/                         # Backend Application (Node.js/Express)
│   ├── api/                       # API Routes & Controllers
│   │   ├── index.js               # Main server file
│   │   ├── models/                # Database models
│   │   │   ├── User.js            # User model
│   │   │   ├── Verification.js   # OTP verification model
│   │   │   └── HealthRecord.js    # Health records model
│   │   └── services/              # Business logic services
│   │       ├── emailService.js    # Email OTP service
│   │       └── openaiService.js   # OpenAI integration
│   │
│   ├── sms-platform/              # SMS/OTP Platform
│   │   ├── src/
│   │   │   ├── index.js           # SMS platform server
│   │   │   ├── services/
│   │   │   │   ├── smsService.js  # SMS service manager
│   │   │   │   └── providers/     # SMS providers
│   │   │   │       ├── email-to-sms.js
│   │   │   │       ├── console-display.js
│   │   │   │       ├── fast2sms.js
│   │   │   │       └── ... (other providers)
│   │   │   └── utils/
│   │   │       └── validation.js
│   │   ├── .env                   # SMS platform config
│   │   ├── package.json
│   │   └── README.md
│   │
│   ├── database/                  # Database scripts
│   │   ├── init-database.js        # MongoDB initialization
│   │   ├── init-database-node.js  # Node.js init script
│   │   ├── setup-database.bat     # Windows setup
│   │   ├── setup-database.sh      # Linux/Mac setup
│   │   └── README.md
│   │
│   ├── config/                    # Configuration files (optional)
│   ├── utils/                     # Utility functions (optional)
│   ├── .env                       # Server environment variables
│   ├── package.json
│   ├── test-email-otp.js          # Email OTP test script
│   └── REORGANIZATION.md          # Reorganization notes
│
├── assets/                        # Project assets
│   └── ... (images, etc.)
│
├── package.json                   # Root package.json
├── README.md                      # Main documentation
├── START.md                       # Quick start guide
└── PROJECT_STRUCTURE.md           # This file
```

## 📂 Folder Descriptions

### `/client` - Frontend
- **Purpose:** React-based user interface
- **Technology:** React 18, React Router, Recharts
- **Port:** 3000 (development)

### `/server/api` - Backend API
- **Purpose:** REST API endpoints and business logic
- **Technology:** Node.js, Express, MongoDB
- **Port:** 5000
- **Main File:** `api/index.js`

### `/server/sms-platform` - SMS/OTP Service
- **Purpose:** Standalone SMS/OTP sending service
- **Technology:** Express, Nodemailer
- **Port:** 3001
- **Main File:** `src/index.js`

### `/server/database` - Database Scripts
- **Purpose:** MongoDB initialization and setup
- **Files:** Database schemas, setup scripts

## 🔄 Migration Notes

### Old Structure → New Structure

**Before:**
```
server/
  └── src/
      ├── index.js
      ├── models/
      └── services/
aimms-sms-platform/  (root level)
```

**After:**
```
server/
  ├── api/
  │   ├── index.js
  │   ├── models/
  │   └── services/
  └── sms-platform/  (moved from root)
```

## 📝 Updated Paths

### Server Entry Point
- **Old:** `server/src/index.js`
- **New:** `server/api/index.js`

### Package.json Scripts
- **Old:** `node src/index.js`
- **New:** `node api/index.js`

### Email Service
- **Old:** Looks for `.env` in `../aimms-sms-platform/`
- **New:** Looks for `.env` in `../sms-platform/` (with fallback)

## ✅ Verification

Check structure:
```bash
cd server
dir /B
```

Should show:
- api/
- sms-platform/
- database/
- package.json
- test-email-otp.js