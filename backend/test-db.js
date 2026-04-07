import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config();

const MONGO_URI = process.env.MONGO_URI;
console.log('Testing connection to:', MONGO_URI.replace(/\/\/.*:.*@/, '//<user>:<pass>@'));

mongoose.connect(MONGO_URI)
    .then(() => {
        console.log('Connected successfully!');
        process.exit(0);
    })
    .catch((err) => {
        console.error('Connection failed:', err);
        process.exit(1);
    });
