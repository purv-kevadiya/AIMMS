# 🚀 AIMMS - Quick Start Guide

## 📋 Prerequisites

Before starting, ensure you have:
- ✅ **Node.js 18+** installed ([Download](https://nodejs.org/))
- ✅ **MongoDB** installed (optional - app works in demo mode without it)
- ✅ **Git** (optional - for cloning)

---

## 🎯 Step 1: Install Dependencies

Open terminal/command prompt in the project root (`F:\AIMMS 2.O`) and run:

```bash
npm run install:all
```

This installs dependencies for:
- Root project
- Frontend (client)
- Backend (server)
- SMS Platform

**Time:** ~2-5 minutes

---

## ⚙️ Step 2: Configure Environment Variables

### A. Server Configuration

Create `server/.env` file:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database (Optional - app works without MongoDB)
MONGODB_URI=mongodb://localhost:27017/AIMMS2O

# Security
JWT_SECRET=your-super-secret-jwt-key-change-this

# AI Services (Optional - demo mode works without it)
OPENAI_API_KEY=your-openai-api-key

# SMS Platform
SMS_API_URL=http://localhost:3001
```

### B. SMS Platform Configuration (for OTP)

Create `server/sms-platform/.env` file:

```env
# Email-to-SMS Configuration (for OTP)
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_gmail_app_password
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587

# Server Configuration
PORT=3001
NODE_ENV=development
```

**To get Gmail App Password:**
1. Enable 2-Step Verification on Gmail
2. Go to https://myaccount.google.com/apppasswords
3. Generate App Password for "Mail"
4. Copy the 16-character password (remove spaces)

---

## 🗄️ Step 3: Setup Database (Optional)

### Option A: Automatic Setup (Recommended)

```bash
npm run init-db
```

### Option B: Manual Setup

```bash
cd server/database
node init-database-node.js
```

**Note:** App works in demo mode without MongoDB, but registration data won't be saved.

---

## 🚀 Step 4: Start the Application

### Option A: Start Everything (Recommended)

```bash
npm run dev
```

This starts:
- ✅ Backend Server on `http://localhost:5000`
- ✅ Frontend App on `http://localhost:3000`
- ✅ SMS Platform on `http://localhost:3001` (if configured)

### Option B: Start Separately

**Terminal 1 - Backend:**
```bash
npm run server
```

**Terminal 2 - Frontend:**
```bash
npm run client
```

**Terminal 3 - SMS Platform (Optional):**
```bash
cd server/sms-platform
npm start
```

---

## 🌐 Step 5: Access the Application

1. **Open your browser**
2. **Go to:** `http://localhost:3000`
3. **You should see:** AIMMS login page

---

## ✅ Step 6: Test the Application

### A. Register a New Account

1. Click **"Create Account"** or go to `/register`
2. Fill in all required fields:
   - Full Name
   - Email Address
   - Phone Number (Indian format: +91XXXXXXXXXX)
   - Date of Birth
   - Password
3. Click **"Send Verification Code"**
4. **Check your email** for OTP code
5. Enter the code and complete registration

### B. Login

1. Go to `/login`
2. Enter your email and password
3. Click **"Sign In"**
4. You'll be redirected to Dashboard

### C. Explore Features

- **Dashboard** - Health overview
- **Health Monitor** - Real-time vitals
- **AI Doctors** - Chat with AI
- **Report Analyzer** - Upload and analyze reports
- And 15+ more features!

---

## 🧪 Testing OTP System

### Test Email OTP

```bash
cd server
node test-email-otp.js your-email@gmail.com
```

This will:
- ✅ Test email configuration
- ✅ Send test email to your inbox
- ✅ Show success or error messages

### Test SMS Platform

```bash
cd server/sms-platform
npm start
```

Check console for:
```
✅ SMS Provider initialized: Email-to-SMS (FREE)
💰 Free providers available: Console Display (FREE), Email-to-SMS (FREE)
```

---

## 🔧 Troubleshooting

### Issue: "Cannot find module"
**Solution:**
```bash
npm run install:all
```

### Issue: "Port already in use"
**Solution:**
- Change PORT in `server/.env`
- Or stop the service using that port

### Issue: "MongoDB connection failed"
**Solution:**
- Start MongoDB service
- Or app will run in demo mode (data won't persist)

### Issue: "OTP not received"
**Solution:**
1. Check `server/sms-platform/.env` is configured
2. Verify Gmail App Password is correct
3. Check spam/junk folder
4. Run test script: `node test-email-otp.js your-email@gmail.com`

### Issue: "Email service not configured"
**Solution:**
1. Create `server/sms-platform/.env` file
2. Add EMAIL_USER and EMAIL_PASS
3. Restart server

---

## 📊 What's Running?

After starting, you should see:

### Backend Server (Port 5000)
```
✅ MongoDB Connected (or running in demo mode)
🚀 Server running on port 5000
```

### Frontend (Port 3000)
```
Compiled successfully!
Local: http://localhost:3000
```

### SMS Platform (Port 3001)
```
✅ SMS Provider initialized: Email-to-SMS (FREE)
📱 AIMMS SMS Platform Running
Port: 3001
```

---

## 🎯 Next Steps

1. ✅ **Register an account** - Create your user profile
2. ✅ **Explore Dashboard** - See your health overview
3. ✅ **Try AI Doctors** - Chat with AI medical assistants
4. ✅ **Upload Reports** - Analyze medical reports with AI
5. ✅ **Monitor Health** - Track vital signs
6. ✅ **Set Medications** - Add medication reminders

---

## 📚 Additional Resources

- **README.md** - Complete project documentation
- **server/sms-platform/README.md** - SMS platform setup
- **server/database/README.md** - Database documentation

---

## 🆘 Need Help?

1. Check the **Troubleshooting** section above
2. Review server console for error messages
3. Check browser console (F12) for frontend errors
4. Verify all `.env` files are configured correctly

---

## ✅ Quick Checklist

Before starting, make sure:
- [ ] Node.js 18+ installed
- [ ] Dependencies installed (`npm run install:all`)
- [ ] `server/.env` file created
- [ ] `server/sms-platform/.env` file created (for OTP)
- [ ] MongoDB running (optional)
- [ ] All services started (`npm run dev`)

---

**You're all set! Start the app and begin exploring AIMMS! 🎉**
