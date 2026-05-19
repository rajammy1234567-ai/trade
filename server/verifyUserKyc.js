const dotenv = require('dotenv');
const mongoose = require('mongoose');
const User = require('./models/User');

// Load environment variables
dotenv.config({ path: './.env' });

const email = process.argv[2];

if (!email) {
  console.log('\n❌ Error: Please provide the user email.');
  console.log('Usage: node verifyUserKyc.js <user_email>\n');
  process.exit(1);
}

const DB = process.env.DATABASE.replace(
  '<PASSWORD>',
  process.env.DATABASE_PASSWORD
);

console.log('Connecting to database...');
mongoose.connect(DB)
  .then(async () => {
    console.log('Connected! Searching for user:', email);
    
    const user = await User.findOne({ email: email.toLowerCase() });
    
    if (!user) {
      console.log(`\n❌ Error: No user found with email "${email}"\n`);
      process.exit(1);
    }
    
    user.kycStatus = 'verified';
    user.kycRejectReason = '';
    await user.save();
    
    console.log('\n=============================================');
    console.log('🎉 SUCCESS: User KYC Verified Successfully!');
    console.log('=============================================');
    console.log(`👤 Name:       ${user.name}`);
    console.log(`📧 Email:      ${user.email}`);
    console.log(`🆔 ID Type:   ${user.kycDocumentType || 'Not Provided'}`);
    console.log(`🔢 ID Number: ${user.kycDocumentNumber || 'Not Provided'}`);
    console.log(`🟢 KYC Status: VERIFIED`);
    console.log('=============================================\n');
    
    mongoose.disconnect();
  })
  .catch(err => {
    console.error('Database connection error:', err);
    process.exit(1);
  });
