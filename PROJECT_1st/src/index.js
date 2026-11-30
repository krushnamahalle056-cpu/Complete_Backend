require('dotenv').config({ path: './env' });

import mongoose from 'mongoose';

mongoose.connect('mongodb://localhost/myapp');

import connectDB from './db';

connectDB();
