/**
 * Test Email OTP Sending
 * Run this to test if email OTP is working
 */

require('dotenv').config();
const emailService = require('./api/services/emailService');

async function testEmailOTP() {
  console.log('\n🧪 Testing Email OTP Service...\n');
  console.log('='.repeat(60));
  
  // Get test email from command line or use default
  const testEmail = process.argv[2] || 'test@example.com';
  const testCode = '1234';
  
  console.log(`📧 Test Email: ${testEmail}`);
  console.log(`🔢 Test Code: ${testCode}\n`);
  
  try {
    const result = await emailService.sendOTPEmail(testEmail, testCode);
    
    console.log('\n📊 Result:');
    console.log('='.repeat(60));
    console.log('Success:', result.success ? '✅' : '❌');
    console.log('Message:', result.message);
    
    if (result.success) {
      console.log('Message ID:', result.messageId);
      console.log('To:', result.to);
      console.log('\n✅ Email OTP sent successfully!');
      console.log(`   Check ${testEmail} for the OTP code.`);
      console.log('   (Also check spam/junk folder)');
    } else {
      console.log('Error:', result.error);
      console.log('\n❌ Email OTP sending failed!');
      console.log('\n🔧 Troubleshooting:');
      if (result.error && result.error.includes('credentials')) {
        console.log('   1. Check server/sms-platform/.env file exists');
        console.log('   2. Verify EMAIL_USER and EMAIL_PASS are set');
        console.log('   3. Make sure Gmail App Password is correct');
      } else if (result.error && result.error.includes('SMTP')) {
        console.log('   1. Check Gmail App Password is correct');
        console.log('   2. Verify 2-Step Verification is enabled');
        console.log('   3. Try generating a new App Password');
      } else {
        console.log('   1. Check server console for detailed error');
        console.log('   2. Verify email configuration in .env');
      }
    }
  } catch (error) {
    console.error('\n❌ Test failed with error:');
    console.error('Error:', error.message);
    console.error('Stack:', error.stack);
  }
  
  console.log('\n' + '='.repeat(60));
  console.log('');
}

testEmailOTP();
