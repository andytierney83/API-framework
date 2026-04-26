/**
 * Environment configuration
 * Junior explanation: This file reads your .env file so tests know
 * which server to talk to (dev, staging, or production).
 * We use dotenv to load the variables.
 */
import dotenv from 'dotenv';
import path from 'path';

// Load .env file from the project root
dotenv.config({ path: path.resolve(__dirname, '../../.env') });

export const config = {
  baseUrl: process.env.BASE_URL || 'http://localhost:3000', // fallback if .env is missing
  env: process.env.NODE_ENV || 'test',
  // You can add more things later, e.g. API_KEY: process.env.API_KEY
};

console.log(`✅ Tests are running against: ${config.baseUrl} (${config.env})`);