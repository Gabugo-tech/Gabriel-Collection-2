// Environment Configuration
require('dotenv').config();

const config = {
  // App
  PORT: process.env.PORT || 5000,
  NODE_ENV: process.env.NODE_ENV || 'development',
  
  // Database - MongoDB
  MONGODB_URI: process.env.MONGODB_URI || 'mongodb://localhost:27017/investment-platform',
  
  // Database - PostgreSQL (Alternative)
  DB_HOST: process.env.DB_HOST || 'localhost',
  DB_PORT: process.env.DB_PORT || 5432,
  DB_NAME: process.env.DB_NAME || 'investment_platform',
  DB_USER: process.env.DB_USER || 'postgres',
  DB_PASSWORD: process.env.DB_PASSWORD || 'password',
  DB_TYPE: process.env.DB_TYPE || 'mongodb', // 'mongodb' or 'postgres'
  
  // JWT
  JWT_SECRET: process.env.JWT_SECRET || 'your_jwt_secret_key_here_change_in_production',
  JWT_EXPIRE: process.env.JWT_EXPIRE || '7d',
  
  // Security
  BCRYPT_ROUNDS: process.env.BCRYPT_ROUNDS || 10,
  CORS_ORIGIN: process.env.CORS_ORIGIN || 'http://localhost:3000',
  
  // External APIs
  MARKET_DATA_API: process.env.MARKET_DATA_API || 'https://api.coingecko.com/api/v3',
  API_KEY: process.env.API_KEY || '',
  
  // Email (for notifications)
  SMTP_HOST: process.env.SMTP_HOST || 'smtp.gmail.com',
  SMTP_PORT: process.env.SMTP_PORT || 587,
  SMTP_USER: process.env.SMTP_USER || '',
  SMTP_PASS: process.env.SMTP_PASS || '',
  
  // Redis (for caching)
  REDIS_URL: process.env.REDIS_URL || 'redis://localhost:6379',
};

// Validate required config
const requiredConfigs = ['JWT_SECRET', 'MONGODB_URI'];
requiredConfigs.forEach(config_key => {
  if (!config[config_key]) {
    console.warn(`Warning: ${config_key} is not set in environment variables`);
  }
});

module.exports = config;
