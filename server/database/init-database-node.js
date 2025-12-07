/**
 * AIMMS 2.O Database Initialization Script (Node.js Version)
 * 
 * This script creates the AIMMS2O database with all necessary collections and indexes.
 * 
 * Usage:
 * 1. Make sure MongoDB is running
 * 2. Run: node init-database-node.js
 * 
 * Or set MONGODB_URI environment variable:
 * MONGODB_URI=mongodb://localhost:27017 node init-database-node.js
 */

const mongoose = require('mongoose');

// MongoDB connection URI
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/AIMMS2O';

async function initializeDatabase() {
  try {
    console.log('🚀 Initializing AIMMS 2.O Database...\n');
    
    // Connect to MongoDB
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB\n');

    const db = mongoose.connection.db;

    // ============================================
    // 1. Create Users Collection
    // ============================================
    console.log('📝 Creating users collection...');
    
    try {
      await db.createCollection('users');
    } catch (err) {
      if (err.code !== 48) { // Collection already exists
        throw err;
      }
      console.log('   (users collection already exists)');
    }

    // Create indexes for users
    await db.collection('users').createIndex({ email: 1 }, { unique: true, name: 'email_unique' });
    await db.collection('users').createIndex({ phone: 1 }, { name: 'phone_index' });
    await db.collection('users').createIndex({ createdAt: -1 }, { name: 'createdAt_index' });
    await db.collection('users').createIndex({ lastLogin: -1 }, { name: 'lastLogin_index' });
    await db.collection('users').createIndex({ role: 1 }, { name: 'role_index' });
    await db.collection('users').createIndex({ isVerified: 1 }, { name: 'isVerified_index' });

    console.log('✅ Users collection ready with indexes\n');

    // ============================================
    // 2. Create Verifications Collection
    // ============================================
    console.log('📝 Creating verifications collection...');
    
    try {
      await db.createCollection('verifications');
    } catch (err) {
      if (err.code !== 48) {
        throw err;
      }
      console.log('   (verifications collection already exists)');
    }

    // Create indexes for verifications
    await db.collection('verifications').createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0, name: 'expiresAt_ttl' });
    await db.collection('verifications').createIndex({ email: 1, phone: 1 }, { name: 'email_phone_index' });
    await db.collection('verifications').createIndex({ code: 1 }, { name: 'code_index' });
    await db.collection('verifications').createIndex({ verified: 1 }, { name: 'verified_index' });

    console.log('✅ Verifications collection ready with indexes\n');

    // ============================================
    // 3. Create VitalSigns Collection
    // ============================================
    console.log('📝 Creating vitalsigns collection...');
    
    try {
      await db.createCollection('vitalsigns');
    } catch (err) {
      if (err.code !== 48) {
        throw err;
      }
      console.log('   (vitalsigns collection already exists)');
    }

    // Create indexes for vitalsigns
    await db.collection('vitalsigns').createIndex({ user: 1, recordedAt: -1 }, { name: 'user_recordedAt_index' });
    await db.collection('vitalsigns').createIndex({ recordedAt: -1 }, { name: 'recordedAt_index' });

    console.log('✅ VitalSigns collection ready with indexes\n');

    // ============================================
    // 4. Create MedicalReports Collection
    // ============================================
    console.log('📝 Creating medicalreports collection...');
    
    try {
      await db.createCollection('medicalreports');
    } catch (err) {
      if (err.code !== 48) {
        throw err;
      }
      console.log('   (medicalreports collection already exists)');
    }

    // Create indexes for medicalreports
    await db.collection('medicalreports').createIndex({ user: 1, createdAt: -1 }, { name: 'user_createdAt_index' });
    await db.collection('medicalreports').createIndex({ type: 1 }, { name: 'type_index' });
    await db.collection('medicalreports').createIndex({ date: -1 }, { name: 'date_index' });
    await db.collection('medicalreports').createIndex({ tags: 1 }, { name: 'tags_index' });

    console.log('✅ MedicalReports collection ready with indexes\n');

    // ============================================
    // 5. Create Medications Collection
    // ============================================
    console.log('📝 Creating medications collection...');
    
    try {
      await db.createCollection('medications');
    } catch (err) {
      if (err.code !== 48) {
        throw err;
      }
      console.log('   (medications collection already exists)');
    }

    // Create indexes for medications
    await db.collection('medications').createIndex({ user: 1, isActive: 1 }, { name: 'user_isActive_index' });
    await db.collection('medications').createIndex({ user: 1, createdAt: -1 }, { name: 'user_createdAt_index' });
    await db.collection('medications').createIndex({ endDate: 1 }, { name: 'endDate_index' });

    console.log('✅ Medications collection ready with indexes\n');

    // ============================================
    // 6. Create Appointments Collection
    // ============================================
    console.log('📝 Creating appointments collection...');
    
    try {
      await db.createCollection('appointments');
    } catch (err) {
      if (err.code !== 48) {
        throw err;
      }
      console.log('   (appointments collection already exists)');
    }

    // Create indexes for appointments
    await db.collection('appointments').createIndex({ user: 1, date: 1 }, { name: 'user_date_index' });
    await db.collection('appointments').createIndex({ date: 1 }, { name: 'date_index' });
    await db.collection('appointments').createIndex({ status: 1 }, { name: 'status_index' });
    await db.collection('appointments').createIndex({ createdAt: -1 }, { name: 'createdAt_index' });

    console.log('✅ Appointments collection ready with indexes\n');

    // ============================================
    // Summary
    // ============================================
    console.log('\n' + '='.repeat(50));
    console.log('✅ Database Initialization Complete!');
    console.log('='.repeat(50));
    console.log('\nDatabase: AIMMS2O');
    console.log('Collections created:');
    console.log('  - users');
    console.log('  - verifications');
    console.log('  - vitalsigns');
    console.log('  - medicalreports');
    console.log('  - medications');
    console.log('  - appointments');
    console.log('\nAll indexes have been created successfully!');
    console.log('\n🚀 Your AIMMS 2.O database is ready to use!\n');

    // Close connection
    await mongoose.connection.close();
    process.exit(0);

  } catch (error) {
    console.error('❌ Error initializing database:', error.message);
    await mongoose.connection.close();
    process.exit(1);
  }
}

// Run initialization
initializeDatabase();

