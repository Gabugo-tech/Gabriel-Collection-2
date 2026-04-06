# 🚀 Quick Start Guide

## Installation & Setup (5 minutes)

### Step 1: Install Dependencies
```bash
cd "f:\Gabriel collection\index.html"
pip install -r requirements.txt
```

### Step 2: Set Environment Variables (Optional)
Create a `.env` file in the project directory:
```
FLUTTERWAVE_SECRET_KEY=FLUTTERWAVE_SECRET_KEY_HERE
FLUTTERWAVE_PUBLIC_KEY=FLUTTERWAVE_PUBLIC_KEY_HERE
ADMIN_EMAIL=admin@gabyclassy.com
ADMIN_PASSWORD=Admin@123
```

### Step 3: Start Backend Server
```bash
python payment.py
```
You should see:
```
Starting backend server...
Admin Account: admin@gabyclassy.com
API running on http://0.0.0.0:3000
```

### Step 4: Open Website
Open your browser and navigate to: `f:\Gabriel collection\index.html\html`

---

## 🔑 Default Credentials

**Admin Account:**
- Email: `admin@gabyclassy.com`
- Password: `Admin@123`

---

## ✨ Key Features Overview

### For Customers

1. **Create Account**
   - Click "Login" button
   - Select "Register" tab
   - Fill in details and create account

2. **Place Order**
   - Browse products
   - Add items to cart (click "Add to Cart" on products)
   - Click cart icon
   - Choose payment method

3. **Payment Options**
   - **Flutterwave**: Real-time payment (card, bank transfer, USSD)
   - **Bank Transfer**: Manual transfer with admin verification

4. **Track Order**
   - Click your profile name
   - View "Order History"
   - See order status and payment status

5. **Get Support**
   - Click chat button in bottom-right
   - Send message to support team
   - Get automatic response

### For Admin

1. **Access Dashboard**
   - Login with admin account
   - Click "Admin" button
   - View dashboard with statistics

2. **Manage Orders**
   - View all customer orders
   - Confirm orders (auto-verify payment)
   - Mark order as shipped (add tracking)
   - Cancel orders if needed

3. **Monitor Payments**
   - See payment status per order
   - Track pending vs verified payments
   - View total revenue

4. **Customer Support**
   - View all chat conversations
   - No additional setup needed

---

## 🔄 Order Processing Flow

```
Customer Places Order
        ↓
Payment Processing
        ↓
Admin Reviews Order (Dashboard)
        ↓
Confirm Order (Payment Verified)
        ↓
Mark as Shipped (Add Tracking)
        ↓
Customer Receives Updates
```

---

## 🛠️ Troubleshooting

### Backend Not Starting
- Ensure Python 3.7+ is installed
- Run: `python --version`
- Check all dependencies: `pip install -r requirements.txt`

### Frontend Can't Connect to Backend
- Verify backend is running on port 3000
- Check: `http://localhost:3000/health` in browser
- Should show: `{"status":"OK",...}`

### Payment Not Working
- Verify Flutterwave keys are set correctly
- Test mode first (use test credentials)
- Check browser console for errors (F12)

### Chat Not Showing Messages
- Ensure backend is running
- Check browser network tab for API calls
- Refresh page and try again

---

## 📱 API Health Check
Test if backend is running:
```
http://localhost:3000/health
```

Response should be:
```json
{
  "status": "OK",
  "message": "Server is running",
  "timestamp": "2026-04-06T..."
}
```

---

## 🔐 Security Notes

⚠️ **Important for Production:**
1. Use HTTPS/TLS encryption
2. Hash passwords with bcrypt
3. Use database instead of in-memory storage
4. Implement proper error logging
5. Add rate limiting
6. Use environment variables for all secrets
7. Add input validation
8. Implement CSRF protection

---

## 💾 Data Persistence

Currently all data is stored in memory. When server restarts:
- ✓ Customer accounts are cleared
- ✓ Orders are cleared
- ✓ Chat messages are cleared

For production, implement with SQLite/PostgreSQL.

---

## 📊 Admin Dashboard Features

| Feature | What It Does |
|---------|-------------|
| Total Orders | Count of all orders |
| Pending Orders | Orders awaiting confirmation |
| Confirmed Orders | Orders verified and ready |
| Total Revenue | Sum of all order amounts |
| Verified Revenue | Payment-confirmed revenue |
| Pending Payments | Unpaid/unverified amounts |
| Total Customers | Count of registered users |

---

## 🎯 Next Steps

1. ✅ Backend running
2. ✅ Frontend accessible
3. 📝 Update Flutterwave public key
4. 🧪 Test with demo orders
5. 💰 Set up real Flutterwave account
6. 📦 Add more products
7. 🚀 Deploy to production

---

## 📞 Support Channels

- **WhatsApp**: 09167240883 or 07051277016
- **Email**: nnanwubagabriel@gmail.com
- **Live Chat**: Available in website

---

## 📚 Detailed Documentation

See `IMPLEMENTATION_GUIDE.md` for complete technical documentation including:
- All API endpoints
- Security features
- Advanced setup
- Architecture details

---

**Version:** 1.0  
**Last Updated:** April 6, 2026
