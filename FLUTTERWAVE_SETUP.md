# Flutterwave Integration Setup Guide

## 📱 Getting Your Flutterwave API Keys

### Step 1: Create Account
1. Go to [Flutterwave Dashboard](https://dashboard.flutterwave.com)
2. Sign up as a Merchant
3. Verify your email

### Step 2: Get API Keys
1. Login to dashboard
2. Go to **Settings → API Keys**
3. Copy your **Live Secret Key** and **Live Public Key**
4. Keep these keys safe - never share them!

### Step 3: Configure the Application

**For Development (Testing):**
```python
# Use test keys from Flutterwave dashboard
FLUTTERWAVE_SECRET_KEY = 'FLWSECK_TEST-your-test-key'
FLUTTERWAVE_PUBLIC_KEY = 'FLWPUBK_TEST-your-test-key'
```

**For Production:**
```python
# Use live keys (after going live on Flutterwave)
FLUTTERWAVE_SECRET_KEY = 'FLWSECK_LIVE-your-live-key'
FLUTTERWAVE_PUBLIC_KEY = 'FLWPUBK_LIVE-your-live-key'
```

### Step 4: Update Your Files

**In payment.py:**
```python
FLUTTERWAVE_SECRET_KEY = os.getenv('FLUTTERWAVE_SECRET_KEY', 'FLWSECK_TEST-...')
FLUTTERWAVE_PUBLIC_KEY = os.getenv('FLUTTERWAVE_PUBLIC_KEY', 'FLWPUBK_TEST-...')
```

**In index.html (JavaScript section):**
```javascript
FlutterwaveCheckout({
    public_key: "FLWPUBK_TEST-your-test-key", // Replace this
    // ... rest of config
});
```

### Step 5: Test Payment

Use Flutterwave test card:
- **Card Number:** 4242 4242 4242 4242
- **Expiry:** 09/32
- **CVV:** 812
- **OTP:** 123456

---

## Admin Access

The admin dashboard is automatically available for the account:
- **Email:** admin@gabyclassy.com
- **Password:** admin123

After login, click the "Admin" button to access:
- Order statistics
- Customer orders management
- Payment verification
- Order status updates
- Shipping management

---

## Customer Features

### Registration
- Create account with email, name, phone, password
- Automatic login after registration

### Shopping
- Browse products
- Add to cart
- Track cart count

### Checkout
- Select payment method (Flutterwave or Bank Transfer)
- Complete payment
- Receive confirmation

### My Account
- View profile
- See order history
- Track order status
- Monitor payment info

### Live Chat
- 24/7 customer support
- Real-time messaging
- Quick response from support team

---

## Payment Flow

```
Customer Clicks "Complete Order"
    ↓
Choose Payment Method (Flutterwave/Transfer)
    ↓
IF Flutterwave:
    → Flutterwave popup opens
    → Customer enters payment details
    → Payment processes
    → Automatic verification
    → Order confirmed
    ↓
IF Bank Transfer:
    → Show bank details
    → Customer transfers money manually
    → Admin verifies payment
    → Order confirmed
    ↓
Order saved to customer account
Order shows in admin dashboard
Admin can confirm/ship order
```

---

## Order Status Workflow

```
Pending → Admin Reviews → Confirmed → Shipped → Delivered
                ↓
          Can Cancel
```

**Pending:** Order received, awaiting payment verification
**Confirmed:** Payment verified, ready for packaging
**Shipped:** Order in transit to customer
**Delivered:** Order reached customer
**Cancelled:** Order cancelled by admin

---

## Support & Contact

### Customer Support
- **Email:** nnanwubagabriel@gmail.com
- **Phone:** 09167240883 / 07051277016
- **WhatsApp:** +234 916 724 0883
- **Live Chat:** Click 💬 button on website

### Bank Transfer Details
- **Account Number:** 9167240883
- **Account Name:** Ekwenugo Nnanwuba Gabriel
- **Bank:** OPay

---

## Common Issues & Solutions

### Payment Button Not Working
- Check Flutterwave public key is correct
- Ensure cart is not empty
- User must be logged in
- Check browser console for errors

### Orders Not Showing in Admin
- Refresh the admin dashboard (F5)
- Check Internet connection
- Verify you're logged in as admin
- Check localStorage is enabled

### Payment Not Verifying
- Check Flutterwave API keys are correct
- Verify backend server is running
- Check network tab in browser dev tools
- Wait 2-3 seconds for verification

### Live Chat Not Working
- Refresh the page
- Check browser allows pop-ups
- Clear browser cache
- Try in incognito mode

---

## Security Checklist

Before going live:

- [ ] Update all API keys from test to live
- [ ] Enable HTTPS on your domain
- [ ] Hash all passwords with bcrypt
- [ ] Use environment variables for keys
- [ ] Implement rate limiting
- [ ] Add server-side input validation
- [ ] Set up proper database (not localStorage)
- [ ] Enable user email verification
- [ ] Add2FA for admin accounts
- [ ] Set up activity logging
- [ ] Test all payment scenarios
- [ ] Update Terms & Conditions
- [ ] Set up privacy policy
- [ ] Add SSL certificate
- [ ] Configure firewall rules

---

Generated: April 6, 2026
