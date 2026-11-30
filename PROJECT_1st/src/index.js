// require('dotenv').config({ path: './env' });
import dotenv from 'dotenv';
dotenv.config({ path: './env' });
import connectDB from './db';

connectDB();

// second approach

import mongoose from 'mongoose';
import { DB_NAME } from './constants';
import express from 'express';
