// require('dotenv').config({ path: './env' });
import dns from 'node:dns';
import dotenv from 'dotenv';

dns.setServers(['8.8.8.8', '8.8.4.4']);
dotenv.config({ path: './env' });
import connectDB from '../db/index.js';

connectDB();

// second approach

import mongoose from 'mongoose';
import { DB_NAME } from './constants.js';
import express from 'express';

const app = express();

(async () => {
  try {
    await mongoose.connect(`${process.env.MONGO_URI}/${DB_NAME}`);
    app.once('error', (error) => {
      console.error('Error connecting to MongoDB:', error);
    });

    app.listen(process.env.PORT, () => {
      console.log(`Server is running on port ${process.env.PORT}`);
    });
  } catch (error) {
    console.error('Error connecting to MongoDB:', error);
  }
})();
