// MongoDB Database Initialization Script
// This script creates the AIMMS2O database and all required collections
// Run with: mongosh < init-database.js
// Or: mongosh --eval "$(cat init-database.js)"

// Connect to MongoDB (default: localhost:27017)
// If using MongoDB Atlas or remote, update connection string

// Switch to or create the database
db = db.getSiblingDB('AIMMS2O');

print('🚀 Initializing AIMMS 2.O Database...\n');

// Create Users Collection
print('📝 Creating users collection...');
db.createCollection('users', {
  validator: {
    $jsonSchema: {
      bsonType: 'object',
      required: ['name', 'email', 'password', 'phone'],
      properties: {
        name: {
          bsonType: 'string',
          maxLength: 50,
          description: 'User full name (required, max 50 chars)'
        },
        email: {
          bsonType: 'string',
          pattern: '^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$',
          description: 'Valid email address (required, unique)'
        },
        password: {
          bsonType: 'string',
          minLength: 6,
          description: 'Hashed password (required, min 6 chars)'
        },
        phone: {
          bsonType: 'string',
          description: 'Phone number (required)'
        },
        dateOfBirth: {
          bsonType: 'date',
          description: 'Date of birth'
        },
        role: {
          enum: ['user', 'admin', 'doctor'],
          description: 'User role'
        },
        isVerified: {
          bsonType: 'bool',
          description: 'Email/phone verification status'
        },
        createdAt: {
          bsonType: 'date',
          description: 'Account creation date'
        },
        lastLogin: {
          bsonType: 'date',
          description: 'Last login timestamp'
        }
      }
    }
  }
});

// Create indexes for users
db.users.createIndex({ email: 1 }, { unique: true });
db.users.createIndex({ phone: 1 });
db.users.createIndex({ createdAt: -1 });
print('✅ Users collection created with indexes\n');

// Create Verifications Collection
print('📝 Creating verifications collection...');
db.createCollection('verifications', {
  validator: {
    $jsonSchema: {
      bsonType: 'object',
      properties: {
        email: {
          bsonType: 'string',
          description: 'Email address for verification'
        },
        phone: {
          bsonType: 'string',
          description: 'Phone number for verification'
        },
        code: {
          bsonType: 'string',
          description: '4-digit verification code'
        },
        expiresAt: {
          bsonType: 'date',
          description: 'Code expiration timestamp'
        },
        verified: {
          bsonType: 'bool',
          description: 'Verification status'
        }
      }
    }
  }
});

// Create indexes for verifications
db.verifications.createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 });
db.verifications.createIndex({ email: 1, phone: 1 });
print('✅ Verifications collection created with TTL index\n');

// Create VitalSigns Collection
print('📝 Creating vitalsigns collection...');
db.createCollection('vitalsigns', {
  validator: {
    $jsonSchema: {
      bsonType: 'object',
      required: ['user'],
      properties: {
        user: {
          bsonType: 'objectId',
          description: 'Reference to user (required)'
        },
        heartRate: {
          bsonType: 'number',
          description: 'Heart rate in BPM'
        },
        bloodPressure: {
          bsonType: 'object',
          properties: {
            systolic: { bsonType: 'number' },
            diastolic: { bsonType: 'number' }
          }
        },
        oxygenLevel: {
          bsonType: 'number',
          description: 'Blood oxygen level percentage'
        },
        temperature: {
          bsonType: 'number',
          description: 'Body temperature'
        },
        respiratoryRate: {
          bsonType: 'number',
          description: 'Breaths per minute'
        },
        glucoseLevel: {
          bsonType: 'number',
          description: 'Blood glucose level'
        },
        weight: {
          bsonType: 'number',
          description: 'Body weight in kg'
        },
        steps: {
          bsonType: 'number',
          description: 'Daily step count'
        },
        caloriesBurned: {
          bsonType: 'number',
          description: 'Calories burned'
        },
        sleepHours: {
          bsonType: 'number',
          description: 'Hours of sleep'
        },
        recordedAt: {
          bsonType: 'date',
          description: 'Recording timestamp'
        },
        source: {
          enum: ['manual', 'device', 'wearable'],
          description: 'Data source type'
        }
      }
    }
  }
});

// Create indexes for vitalsigns
db.vitalsigns.createIndex({ user: 1, recordedAt: -1 });
print('✅ VitalSigns collection created with indexes\n');

// Create MedicalReports Collection
print('📝 Creating medicalreports collection...');
db.createCollection('medicalreports', {
  validator: {
    $jsonSchema: {
      bsonType: 'object',
      required: ['user', 'type'],
      properties: {
        user: {
          bsonType: 'objectId',
          description: 'Reference to user (required)'
        },
        type: {
          enum: ['blood_test', 'imaging', 'ecg', 'prescription', 'discharge_summary', 'other'],
          description: 'Report type (required)'
        },
        title: {
          bsonType: 'string',
          description: 'Report title'
        },
        date: {
          bsonType: 'date',
          description: 'Report date'
        },
        hospital: {
          bsonType: 'string',
          description: 'Hospital/clinic name'
        },
        doctor: {
          bsonType: 'string',
          description: 'Doctor name'
        },
        fileUrl: {
          bsonType: 'string',
          description: 'File URL/path'
        },
        fileName: {
          bsonType: 'string',
          description: 'Original file name'
        },
        fileSize: {
          bsonType: 'number',
          description: 'File size in bytes'
        },
        aiAnalysis: {
          bsonType: 'object',
          description: 'AI analysis results'
        },
        tags: {
          bsonType: 'array',
          items: { bsonType: 'string' },
          description: 'Report tags'
        },
        createdAt: {
          bsonType: 'date',
          description: 'Creation timestamp'
        }
      }
    }
  }
});

// Create indexes for medicalreports
db.medicalreports.createIndex({ user: 1, date: -1 });
print('✅ MedicalReports collection created with indexes\n');

// Create Medications Collection
print('📝 Creating medications collection...');
db.createCollection('medications', {
  validator: {
    $jsonSchema: {
      bsonType: 'object',
      required: ['user', 'name'],
      properties: {
        user: {
          bsonType: 'objectId',
          description: 'Reference to user (required)'
        },
        name: {
          bsonType: 'string',
          description: 'Medication name (required)'
        },
        dosage: {
          bsonType: 'string',
          description: 'Dosage information'
        },
        frequency: {
          bsonType: 'string',
          description: 'Frequency of intake'
        },
        times: {
          bsonType: 'array',
          items: { bsonType: 'string' },
          description: 'Specific times for medication'
        },
        category: {
          bsonType: 'string',
          description: 'Medication category'
        },
        prescribedBy: {
          bsonType: 'string',
          description: 'Prescribing doctor'
        },
        startDate: {
          bsonType: 'date',
          description: 'Start date'
        },
        endDate: {
          bsonType: 'date',
          description: 'End date'
        },
        instructions: {
          bsonType: 'string',
          description: 'Special instructions'
        },
        refillReminder: {
          bsonType: 'bool',
          description: 'Refill reminder enabled'
        },
        remainingDays: {
          bsonType: 'number',
          description: 'Days remaining'
        },
        isActive: {
          bsonType: 'bool',
          description: 'Active status'
        },
        createdAt: {
          bsonType: 'date',
          description: 'Creation timestamp'
        }
      }
    }
  }
});

// Create indexes for medications
db.medications.createIndex({ user: 1, isActive: 1 });
print('✅ Medications collection created with indexes\n');

// Create Appointments Collection
print('📝 Creating appointments collection...');
db.createCollection('appointments', {
  validator: {
    $jsonSchema: {
      bsonType: 'object',
      required: ['user'],
      properties: {
        user: {
          bsonType: 'objectId',
          description: 'Reference to user (required)'
        },
        doctorName: {
          bsonType: 'string',
          description: 'Doctor name'
        },
        specialty: {
          bsonType: 'string',
          description: 'Medical specialty'
        },
        hospital: {
          bsonType: 'string',
          description: 'Hospital/clinic name'
        },
        date: {
          bsonType: 'date',
          description: 'Appointment date'
        },
        time: {
          bsonType: 'string',
          description: 'Appointment time'
        },
        type: {
          enum: ['in_person', 'video', 'phone'],
          description: 'Appointment type'
        },
        status: {
          enum: ['scheduled', 'completed', 'cancelled', 'rescheduled'],
          description: 'Appointment status'
        },
        notes: {
          bsonType: 'string',
          description: 'Additional notes'
        },
        createdAt: {
          bsonType: 'date',
          description: 'Creation timestamp'
        }
      }
    }
  }
});

// Create indexes for appointments
db.appointments.createIndex({ user: 1, date: 1 });
print('✅ Appointments collection created with indexes\n');

print('✨ Database initialization complete!');
print('📊 Database: AIMMS2O');
print('📁 Collections created:');
print('   - users');
print('   - verifications');
print('   - vitalsigns');
print('   - medicalreports');
print('   - medications');
print('   - appointments');
print('\n✅ Ready to use!');

