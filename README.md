# InvestPro - Investment Platform

A professional investment dashboard platform built with Next.js, Node.js/Express, and MongoDB.

## Features

- 📊 Real-time portfolio dashboard
- 💹 Live market data integration
- 🔐 Secure authentication (JWT)
- 💰 Portfolio management
- 📈 Transaction history
- 🎨 Modern dark UI with Tailwind CSS

## Tech Stack

### Frontend
- **Next.js 14** - React framework
- **Tailwind CSS** - Styling
- **Recharts** - Charts and graphs
- **Zustand** - State management
- **Axios** - HTTP client

### Backend
- **Node.js** - Runtime
- **Express** - Web server
- **MongoDB/PostgreSQL** - Database
- **JWT** - Authentication
- **Bcrypt** - Password hashing
- **Helmet** - Security headers
- **CORS** - Cross-origin handling

## Project Structure

```
investment-platform/
├── frontend/                 # Next.js frontend
│   ├── app/                 # App router pages
│   ├── components/          # React components
│   ├── lib/                 # Utilities & API client
│   └── public/              # Static assets
├── backend/                 # Node.js backend
│   └── src/
│       ├── models/          # MongoDB schemas
│       ├── routes/          # API endpoints
│       ├── middleware/      # Auth, validation
│       └── server.js        # Entry point
└── README.md
```

## Getting Started

### Prerequisites
- Node.js 18+
- MongoDB 5+ or PostgreSQL 12+
- npm or yarn

### Backend Setup

1. **Install dependencies**
```bash
cd backend
npm install
```

2. **Configure environment**
```bash
cp .env.example .env
# Edit .env with your settings
```

3. **Start MongoDB** (if using MongoDB)
```bash
# Windows
mongod

# macOS
brew services start mongodb-community

# Linux
sudo systemctl start mongod
```

4. **Run backend**
```bash
npm run dev
```

Backend will run on `http://localhost:5000`

### Frontend Setup

1. **Install dependencies**
```bash
cd frontend
npm install
```

2. **Create environment file**
```bash
# .env.local
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

3. **Run frontend**
```bash
npm run dev
```

Frontend will run on `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/profile` - Update profile

### Portfolio
- `GET /api/portfolio` - Get user portfolio
- `POST /api/portfolio/buy` - Buy asset
- `GET /api/portfolio/transactions` - Get transactions

### Market
- `GET /api/market/prices` - Get asset prices
- `GET /api/market/trending` - Get trending assets

## Security Features

### Authentication
- ✅ JWT-based authentication
- ✅ Bcrypt password hashing (10 rounds)
- ✅ Token expiration (7 days default)
- ✅ Refresh token support ready

### API Security
- ✅ Helmet.js - Security headers
- ✅ CORS enabled with origin checking
- ✅ Input validation with express-validator
- ✅ Rate limiting ready
- ✅ SQL injection prevention (Mongoose)
- ✅ XSS protection

### Best Practices
- ✅ Environment variables for secrets
- ✅ HTTPS ready (configure in production)
- ✅ Secure password requirements
- ✅ Token storage in localStorage (frontend)
- ✅ Error handling without exposing details

### Production Recommendations

1. **Enable HTTPS**
```bash
# Use nginx or Let's Encrypt certificates
```

2. **Implement Rate Limiting**
```bash
npm install express-rate-limit
```

3. **Add 2FA**
```bash
npm install speakeasy qrcode
```

4. **Database Security**
- Use strong credentials
- Enable authentication
- Regular backups
- Encryption at rest

5. **Environment Variables**
```bash
# backend/.env (production)
NODE_ENV=production
JWT_SECRET=<very-strong-random-key>
BCRYPT_ROUNDS=12
CORS_ORIGIN=https://yourdomain.com
```

## Database Schema

### Users
```javascript
{
  _id: ObjectId,
  firstName: String,
  lastName: String,
  email: String (unique),
  password: String (hashed),
  profileImage: String,
  accountBalance: Number,
  verificationStatus: String,
  twoFactorEnabled: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### Portfolio
```javascript
{
  _id: ObjectId,
  userId: ObjectId (ref: User),
  holdings: [{
    symbol: String,
    quantity: Number,
    purchasePrice: Number,
    currentPrice: Number
  }],
  totalValue: Number,
  cashBalance: Number,
  createdAt: Date,
  updatedAt: Date
}
```

### Transactions
```javascript
{
  _id: ObjectId,
  userId: ObjectId (ref: User),
  type: String (buy/sell/deposit/withdraw),
  symbol: String,
  quantity: Number,
  price: Number,
  amount: Number,
  status: String,
  createdAt: Date
}
```

## Testing

### Backend Testing
```bash
cd backend
npm test
```

### Frontend Testing
```bash
cd frontend
npm test
```

## Deployment

### Backend (Heroku)
```bash
heroku create your-app-name
git push heroku main
```

### Frontend (Vercel)
```bash
vercel deploy
```

### Docker
```dockerfile
# Backend Dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY src ./src
EXPOSE 5000
CMD ["npm", "start"]
```

## Environment Variables

### Backend (.env)
```
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/investment-platform
JWT_SECRET=your_jwt_secret_key_here_change_in_production
JWT_EXPIRE=7d
BCRYPT_ROUNDS=10
CORS_ORIGIN=http://localhost:3000
MARKET_DATA_API=https://api.coingecko.com/api/v3
```

### Frontend (.env.local)
```
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

## Common Issues

### CORS Errors
Solution: Ensure CORS_ORIGIN in backend .env matches frontend URL

### MongoDB Connection Failed
Solution: Ensure MongoDB is running and URI is correct

### Port Already in Use
Solution: Kill process or change PORT in .env

## Contributing
Contributions welcome! Please follow existing code style.

## License
MIT

## Support
For issues and questions, create an issue in the repository.

---

**Made with ❤️ by Gabriel Investor Team**
