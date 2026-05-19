const dotenv = require('dotenv');
const mongoose = require('mongoose');
const User = require('./models/User');

// Load environment variables
dotenv.config({ path: './.env' });

const email = process.argv[2];

if (!email) {
  console.log('\n❌ Error: Please provide the user email.');
  console.log('Usage: node makeAdmin.js <user_email>\n');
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
    
    user.role = 'admin';
    await user.save();
    
    console.log('\n=============================================');
    console.log('🎉 SUCCESS: User Promoted to Admin!');
    console.log('=============================================');
    console.log(`👤 Name:       ${user.name}`);
    console.log(`📧 Email:      ${user.email}`);
    console.log(`🔑 Role:       ADMIN`);
    console.log('=============================================\n');
    
    mongoose.disconnect();
  })
  .catch(err => {
    console.error('Database connection error:', err);
    process.exit(1);
  });
