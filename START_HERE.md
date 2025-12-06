# 🚀 AIMMS - Quick Start Guide

## 📋 Step 1: Test AIMMS on Your PC (Local Testing)

### A. Install Dependencies
Open PowerShell/Command Prompt in `F:\AIMMS 2.O` and run:
```bash
npm run install:all
```

### B. Start the Application
Run this command:
```bash
npm run dev
```

This will start:
- **Backend Server**: `server/src/index.js` → http://localhost:5000
- **Frontend App**: `client/src/index.js` → http://localhost:3000

### C. Open in Browser
Open your browser and go to: **http://localhost:3000**

### D. Test Features
- ✅ Register/Login (works without MongoDB)
- ✅ Dashboard
- ✅ Health Monitor (demo data)
- ✅ AI Doctors (works without OpenAI API key, shows demo responses)
- ✅ All other features

**Note:** The app works in demo mode without MongoDB or OpenAI API key!

---

## 📁 Important Files

| File | Purpose |
|------|---------|
| `package.json` | Root config - has `npm run dev` command |
| `server/src/index.js` | Backend server (port 5000) |
| `client/src/index.js` | Frontend React app (port 3000) |
| `server/.env` | Optional - for MongoDB & OpenAI (create if needed) |

---

## 🌐 Step 2: Deploy AIMMS (After Testing)

### Option A: Deploy to Vercel/Netlify (Easiest)

1. **Build the frontend:**
   ```bash
   npm run build
   ```
   This creates: `client/build/` folder

2. **Deploy `client/build/` to:**
   - **Vercel**: https://vercel.com
   - **Netlify**: https://netlify.com
   - Just drag & drop the `build` folder!

3. **Deploy backend to:**
   - **Railway**: https://railway.app
   - **Render**: https://render.com
   - Upload `server/` folder

### Option B: Deploy to Your Own Server

1. Build frontend: `npm run build`
2. Upload `client/build/` to your web server
3. Upload `server/` to your Node.js server
4. Set environment variables in `server/.env`

---

## 🔧 Optional: Create `.env` File

Create `server/.env` file (optional for local testing):
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/aimms
JWT_SECRET=your-super-secret-jwt-key-here
OPENAI_API_KEY=your-openai-api-key-here
```

**Note:** App works without this file! It uses default values.

---

## ✅ Quick Commands Reference

| Command | What It Does |
|---------|--------------|
| `npm run install:all` | Install all dependencies |
| `npm run dev` | Start both frontend & backend |
| `npm run client` | Start only frontend |
| `npm run server` | Start only backend |
| `npm run build` | Build for production |

---

## 🎯 Testing Checklist

- [ ] Dependencies installed
- [ ] App starts with `npm run dev`
- [ ] Frontend opens at http://localhost:3000
- [ ] Backend running at http://localhost:5000
- [ ] Can register/login
- [ ] Dashboard loads
- [ ] Features work

---

**Ready to test? Start with Step 1B!** 🚀

