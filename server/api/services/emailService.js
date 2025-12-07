/**
 * Email Service for Sending OTP via Email
 * Reliable alternative to SMS
 */

const nodemailer = require('nodemailer');

// Try to get email config from SMS platform .env or use server .env
let emailUser, emailPass, emailHost, emailPort;

// Load email config - try multiple sources
function loadEmailConfig() {
  try {
    const fs = require('fs');
    const path = require('path');
    
    // Try SMS platform .env - check new location first
    // Priority 1: server/sms-platform/.env (current location)
    let smsEnvPath = path.join(__dirname, '..', '..', 'sms-platform', '.env');
    // Priority 2: root/aimms-sms-platform/.env (legacy location)
    if (!fs.existsSync(smsEnvPath)) {
      smsEnvPath = path.join(__dirname, '..', '..', '..', 'aimms-sms-platform', '.env');
    }
    
    if (fs.existsSync(smsEnvPath)) {
      const smsEnvContent = fs.readFileSync(smsEnvPath, 'utf8');
      const lines = smsEnvContent.split('\n');
      
      for (const line of lines) {
        const trimmed = line.trim();
        if (trimmed && !trimmed.startsWith('#')) {
          if (trimmed.startsWith('EMAIL_USER=')) {
            emailUser = trimmed.substring('EMAIL_USER='.length).trim();
          } else if (trimmed.startsWith('EMAIL_PASS=')) {
            emailPass = trimmed.substring('EMAIL_PASS='.length).trim();
          } else if (trimmed.startsWith('EMAIL_HOST=')) {
            emailHost = trimmed.substring('EMAIL_HOST='.length).trim();
          } else if (trimmed.startsWith('EMAIL_PORT=')) {
            emailPort = parseInt(trimmed.substring('EMAIL_PORT='.length).trim());
          }
        }
      }
      
      if (emailUser && emailPass) {
        console.log('✅ Email config loaded from SMS platform .env');
        return true;
      }
    }
  } catch (error) {
    console.warn('⚠️  Could not load SMS platform .env:', error.message);
  }

  // Fallback to server .env or process.env
  emailUser = emailUser || process.env.EMAIL_USER;
  emailPass = emailPass || process.env.EMAIL_PASS;
  emailHost = emailHost || process.env.EMAIL_HOST || 'smtp.gmail.com';
  emailPort = emailPort || parseInt(process.env.EMAIL_PORT || '587');
  
  if (emailUser && emailPass) {
    console.log('✅ Email config loaded from server .env or process.env');
    return true;
  }
  
  return false;
}

// Load config on module load
loadEmailConfig();

/**
 * Send OTP via Email
 */
async function sendOTPEmail(email, code) {
  try {
    // Reload config if not set
    if (!emailUser || !emailPass) {
      console.log('⚠️  Email config not loaded, attempting to reload...');
      loadEmailConfig();
    }
    
    if (!emailUser || !emailPass) {
      console.error('❌ Email service: EMAIL_USER or EMAIL_PASS not configured');
      console.error('   Please check server/sms-platform/.env file');
      console.error('   Required: EMAIL_USER and EMAIL_PASS');
      return {
        success: false,
        message: 'Email service not configured. Please set EMAIL_USER and EMAIL_PASS in server/sms-platform/.env',
        error: 'Email credentials missing'
      };
    }

    // Remove spaces from app password
    const cleanedPass = emailPass.replace(/\s+/g, '');

    console.log(`📧 Email Service: Sending OTP to ${email} via ${emailHost}:${emailPort}`);

    // Create transporter
    const transporter = nodemailer.createTransport({
      host: emailHost,
      port: emailPort,
      secure: emailPort === 465,
      auth: {
        user: emailUser,
        pass: cleanedPass
      },
      tls: {
        rejectUnauthorized: false
      }
    });

    // Verify connection
    try {
      await transporter.verify();
      console.log('✅ Email Service: SMTP connection verified');
    } catch (verifyError) {
      console.error('❌ Email Service: SMTP verification failed:', verifyError.message);
      return {
        success: false,
        message: 'SMTP connection failed',
        error: verifyError.message
      };
    }

    // Email content
    const subject = 'AIMMS Verification Code';
    const text = `Your AIMMS verification code is ${code}. This code is valid for 10 minutes. Do not share this code with anyone.`;
    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
        <h2 style="color: #667eea;">AIMMS Verification Code</h2>
        <p>Your verification code is:</p>
        <div style="background: #f5f5f5; padding: 20px; text-align: center; font-size: 32px; font-weight: bold; letter-spacing: 8px; color: #667eea; margin: 20px 0; border-radius: 8px;">
          ${code}
        </div>
        <p>This code is valid for <strong>10 minutes</strong>.</p>
        <p style="color: #999; font-size: 12px; margin-top: 30px;">Do not share this code with anyone. If you didn't request this code, please ignore this email.</p>
      </div>
    `;

    // Send email - THIS ACTUALLY SENDS THE EMAIL
    console.log(`📤 Sending email to: ${email}`);
    console.log(`   From: ${emailUser}`);
    console.log(`   Subject: ${subject}`);
    console.log(`   Code: ${code}`);
    
    const info = await transporter.sendMail({
      from: `"AIMMS" <${emailUser}>`,
      to: email,  // THIS IS THE USER'S EMAIL ADDRESS
      subject: subject,
      text: text,
      html: html
    });

    console.log(`✅✅✅ Email Service: OTP email ACTUALLY SENT!`);
    console.log(`   To: ${email}`);
    console.log(`   Message ID: ${info.messageId}`);
    console.log(`   Response: ${info.response}`);
    console.log(`   ✅ User should check their email inbox now!`);

    return {
      success: true,
      message: 'OTP sent via email - check your inbox!',
      messageId: info.messageId,
      to: email
    };
  } catch (error) {
    console.error('❌ Email Service error:', error.message);
    return {
      success: false,
      message: 'Failed to send email',
      error: error.message
    };
  }
}

module.exports = {
  sendOTPEmail
};
