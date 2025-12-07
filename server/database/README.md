# AIMMS 2.O Database Initialization

This folder contains scripts to automatically create and initialize the AIMMS 2.O database.

## 📋 Available Scripts

### 1. `init-database.js` (MongoDB Shell Version)
- Uses MongoDB shell commands
- Best for direct MongoDB connections
- **Usage:**
  ```bash
  mongosh < init-database.js
  ```
  Or if you have MongoDB shell installed:
  ```bash
  mongosh mongodb://localhost:27017 < init-database.js
  ```

### 2. `init-database-node.js` (Node.js Version)
- Uses Node.js and Mongoose
- Best for Node.js environments
- **Usage:**
  ```bash
  cd server/database
  node init-database-node.js
  ```
  
  Or with custom MongoDB URI:
  ```bash
  MONGODB_URI=mongodb://your-host:27017/AIMMS2O node init-database-node.js
  ```

## 🗄️ What Gets Created

The scripts automatically create:

### Database
- **Name:** `AIMMS2O`

### Collections with Indexes

1. **users**
   - Email (unique index)
   - Phone index
   - CreatedAt index
   - LastLogin index
   - Role index
   - IsVerified index

2. **verifications**
   - TTL index on expiresAt (auto-delete expired)
   - Email/Phone compound index
   - Code index
   - Verified index

3. **vitalsigns**
   - User + RecordedAt compound index
   - RecordedAt index

4. **medicalreports**
   - User + CreatedAt compound index
   - Type index
   - Date index
   - Tags index

5. **medications**
   - User + IsActive compound index
   - User + CreatedAt compound index
   - EndDate index

6. **appointments**
   - User + Date compound index
   - Date index
   - Status index
   - CreatedAt index

## 🚀 Quick Start

### Option 1: Using MongoDB Shell
```bash
# Make sure MongoDB is running
mongosh < server/database/init-database.js
```

### Option 2: Using Node.js
```bash
# From project root
cd server/database
node init-database-node.js
```

### Option 3: From Project Root
```bash
# If you have npm script set up
npm run init-db
```

## 📤 Uploading to Production

1. **Upload the script file** (`init-database-node.js` or `init-database.js`) to your server
2. **Make sure MongoDB is accessible** from your server
3. **Run the script:**
   ```bash
   node init-database-node.js
   ```
4. **Update your `.env` file** with the correct database name:
   ```
   MONGODB_URI=mongodb://your-host:27017/AIMMS2O
   ```

## ✅ Verification

After running the script, verify the database was created:

```bash
mongosh
use AIMMS2O
show collections
```

You should see:
- users
- verifications
- vitalsigns
- medicalreports
- medications
- appointments

## 🔄 Re-running the Script

The scripts are **idempotent** - you can run them multiple times safely. They will:
- Skip creating collections that already exist
- Update indexes if needed
- Not delete any existing data

## 📝 Notes

- The database name is **AIMMS2O** (URL-safe version of "AIMMS 2.O")
- All indexes are optimized for common query patterns
- The verifications collection has TTL (Time To Live) enabled for automatic cleanup
- Make sure MongoDB is running before executing the scripts

