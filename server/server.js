const dotenv = require('dotenv');
const mongoose = require('mongoose');
const dns = require('dns');

// Fix for DNS resolution issues with MongoDB Atlas
dns.setServers(['8.8.8.8', '8.8.4.4']);

// Handle uncaught exceptions
process.on('uncaughtException', (err) => {
    console.log('UNCAUGHT EXCEPTION! 💥 Shutting down...');
    console.log(err.name, err.message);
    process.exit(1);
});

dotenv.config({ path: './.env' });
const app = require('./app');

const DB = process.env.DATABASE.replace(
    '<PASSWORD>',
    process.env.DATABASE_PASSWORD
);

if (!process.env.JWT_SECRET) {
    console.error('FATAL ERROR: JWT_SECRET is not defined in .env file');
    process.exit(1);
}

console.log('Connecting to DB...');
mongoose.connect(DB)
    .then(() => console.log('DB connection successful!'))
    .catch(err => {
        console.error('DB Connection Error: ', err.message);
        console.log('Please check your IP whitelist in MongoDB Atlas and your database credentials.');
    });

const port = process.env.PORT || 5000;
const server = app.listen(port, () => {
    console.log(`App running on port ${port}...`);
});

// Handle unhandled rejections
process.on('unhandledRejection', (err) => {
    console.log('UNHANDLED REJECTION! 💥 Shutting down...');
    console.log(err.name, err.message);
    server.close(() => {
        process.exit(1);
    });
});
