# InvestPro Setup Guide

## Prerequisites Check

Verify you have the following installed:

```bash
# Check Node.js version (need 18+)
node --version

# Check npm version
npm --version

# Check MongoDB (if using MongoDB)
mongod --version
```

## Quick Start (5 minutes)

### 1. Clone & Navigate
```bash
cd investment-platform
```

### 2. Backend Setup
```bash
cd backend

# Install dependencies
npm install

# Create .env file from template
copy .env.example .env
# On macOS/Linux: cp .env.example .env

# Edit .env with your values (keep defaults for local development)

# Start the server
npm run dev
# Should see: "Server running on port 5000"
```

### 3. Frontend Setup (New Terminal)
```bash
cd frontend

# Install dependencies
npm install

# Create .env.local file
echo NEXT_PUBLIC_API_URL=http://localhost:5000/api > .env.local

# Start development server
npm run dev
# Should see: "Ready in Xs"
```

### 4. Access Application
- Open browser: `http://localhost:3000`
- Login or register with test account

## Project Files Overview

### Frontend Structure
```
frontend/
├── app/
│   ├── layout.js           # Root layout
│   ├── page.js             # Dashboard page
│   ├── login/page.js       # Login page
│   └── register/page.js    # Registration page
├── components/
│   ├── Dashboard.js        # Main dashboard
│   ├── Navbar.js           # Top navigation
│   ├── Sidebar.js          # Left sidebar
│   ├── PortfolioOverview.js
│   ├── PortfolioChart.js
│   ├── HoldingsTable.js
│   └── RecentTransactions.js
├── lib/
│   ├── api.js              # API client
│   └── store.js            # Zustand store
└── package.json
```

### Backend Structure
```
backend/
├── src/
│   ├── models/
│   │   ├── User.js
│   │   ├── Portfolio.js
│   │   └── Transaction.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── portfolio.js
│   │   └── market.js
│   ├── middleware/
│   │   ├── auth.js
│   │   └── validation.js
│   └── server.js           # Main server
├── .env.example
└── package.json
```

## Features to Try

### 1. Authentication
- Register new account
- Login with credentials
- View profile in navbar

### 2. Dashboard
- View portfolio overview
- Check recent transactions
- Monitor asset holdings

### 3. Charts
- Portfolio performance over time
- Asset distribution
- Price trends

## Security Checklist

Before deploying to production:

- [ ] Change JWT_SECRET to strong random value
- [ ] Update CORS_ORIGIN to your domain
- [ ] Enable HTTPS
- [ ] Set NODE_ENV=production
- [ ] Use strong database credentials
- [ ] Enable database authentication
- [ ] Set BCRYPT_ROUNDS=12+
- [ ] Add rate limiting
- [ ] Implement request logging
- [ ] Set up error monitoring
- [ ] Enable 2-factor authentication
- [ ] Regular security audits

## Customization

### Change App Colors
Edit `frontend/tailwind.config.js`:
```javascript
theme: {
  extend: {
    colors: {
      primary: '#your-color',
    }
  }
}
```

### Add New API Endpoints
1. Create route file: `backend/src/routes/newfeature.js`
2. Add to `backend/src/server.js`: `app.use('/api/newfeature', newfeatureRoutes);`
3. Add client method in `frontend/lib/api.js`

### Modify Dashboard Layout
Edit `frontend/components/Dashboard.js` and child components

## Troubleshooting

### Port 5000 already in use
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# macOS/Linux
lsof -i :5000
kill -9 <PID>
```

### MongoDB won't connect
```bash
# Verify MongoDB is running
# Windows: Check Services
# macOS: brew services list | grep mongo
# Linux: sudo systemctl status mongod

# Reset connection string in .env
MONGODB_URI=mongodb://localhost:27017/investment-platform
```

### CORS errors
- Ensure backend CORS_ORIGIN matches frontend URL
- Restart backend server after changing .env

### "Cannot find module"
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

## Next Steps

1. **Add More Features**
   - Market watch list
   - Portfolio analysis
   - News integration
   - Mobile app

2. **Scale Infrastructure**
   - Docker containerization
   - CI/CD pipeline
   - Load balancing
   - Monitoring

3. **Enhance Security**
   - 2FA implementation
   - KYC verification
   - Advanced fraud detection
   - Audit logging

4. **Performance**
   - Database indexing
   - Caching layer (Redis)
   - API optimization
   - CDN for frontend

## Support Resources

- [Next.js Docs](https://nextjs.org/docs)
- [Express Guide](https://expressjs.com/)
- [MongoDB Manual](https://docs.mongodb.com/manual/)
- [Tailwind CSS](https://tailwindcss.com/docs)

## Additional Commands

### Production Build
```bash
# Frontend
npm run build
npm start

# Backend
NODE_ENV=production npm start
```

### Logging
```bash
# Backend logs (with Morgan)
# All requests automatically logged
```

### Database Cleanup
```bash
# MongoDB CLI
mongo
use investment-platform
db.users.deleteMany({})
```

---

**Happy investing! 📈**
