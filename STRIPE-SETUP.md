# 💳 Stripe Donation Setup Guide

Complete guide to connect your Stripe account to accept donations on your website.

---

## ✅ You Already Have: Stripe Account

Perfect! Now let's connect it to your website to accept donations.

---

## 🎯 Two Options to Accept Donations

### **Option 1: Payment Links** ⭐ **RECOMMENDED - Easiest**
Simple, no coding required - just copy and paste a link.

### **Option 2: Stripe Checkout** (Advanced)
More integrated, requires some code modifications.

---

## 📋 OPTION 1: Stripe Payment Links (Recommended)

### Step 1: Log into Stripe Dashboard

1. Go to https://dashboard.stripe.com
2. Log in with your Stripe account
3. Make sure you're in **Live Mode** (not Test Mode)

### Step 2: Create a Product

1. Click **"Products"** in the left sidebar
2. Click **"+ Add Product"** (top right)
3. Fill in product details:
   - **Name:** Community Service Donation
   - **Description:** Support free home repairs for seniors and veterans
   - **Image:** Optional (upload a photo)
   
4. Under **Pricing:**
   - Select **"One time"**
   - **Price:** Leave blank or set suggested amount
   - Check **"Customer chooses price"** ✅ (Important!)
   - Set minimum: $10

5. Click **"Save product"**

### Step 3: Create Payment Link

1. After creating product, click **"Create payment link"** button
2. Configure settings:
   - ✅ **Customer chooses price** (should be checked)
   - Set suggested prices: $50, $100, $150, $300
   - ✅ **Collect customer's billing address** (optional)
   - ✅ **Allow promotion codes** (optional)

3. Under **"After payment"**:
   - Select **"Show confirmation page"**
   - Add custom message:
     ```
     Thank you for your donation! Your support helps us provide free home repairs to seniors and veterans in need. We'll send you a receipt via email.
     ```

4. Click **"Create link"**

### Step 4: Copy Your Payment Link

1. Stripe will generate a URL like:
   ```
   https://buy.stripe.com/XXXXXXXXXXXXX
   ```

2. **Copy this entire URL**

### Step 5: Add Link to Your Website

1. Open `community.html` in a text editor
2. Find this line (around line 230):
   ```html
   <a href="#" id="stripeDonatBtn" class="btn btn-primary btn-large"
   ```

3. Replace `href="#"` with your Stripe link:
   ```html
   <a href="https://buy.stripe.com/YOUR_LINK_HERE" id="stripeDonatBtn" class="btn btn-primary btn-large"
   ```

4. **Example:**
   ```html
   <a href="https://buy.stripe.com/test_abcd1234" id="stripeDonatBtn" class="btn btn-primary btn-large" target="_blank">
   ```

5. Save the file

### Step 6: Test It!

1. Open `community.html` in your browser
2. Scroll to donation section
3. Click **"Donate Securely with Stripe"**
4. Should open Stripe payment page
5. Test with Stripe test card: 4242 4242 4242 4242

**✅ Done! You're now accepting donations!**

---

## 💡 OPTION 2: Stripe Checkout (Advanced)

For a more integrated experience with donation amounts pre-selected.

### What You Need:
- Stripe Publishable Key
- Stripe Secret Key (keep this SECRET!)
- Backend server or serverless function

### Not Recommended Because:
- Requires backend server
- More complex setup
- Security considerations
- Option 1 is simpler and works perfectly

**Recommendation:** Stick with Payment Links (Option 1) unless you need advanced features.

---

## 🎨 Customizing Your Donation Page

### In Stripe Dashboard:

1. Go to **Settings** → **Branding**
2. Upload your logo
3. Set brand colors:
   - **Primary color:** #1e3a5f (navy blue)
   - **Background:** #ffffff (white)
3. Save changes

Now your Stripe checkout will match your website branding!

---

## 📧 Email Receipts

Stripe automatically sends email receipts to donors!

### To Customize Receipt Emails:

1. Go to **Settings** → **Emails**
2. Click **"Customer emails"**
3. Customize:
   - Receipt subject line
   - Receipt email content
   - Add your logo
4. Save changes

---

## 🔔 Get Notified of Donations

### Email Notifications:

1. Go to **Settings** → **Notifications**
2. Under **"Successful payments"**, add your email
3. You'll get instant notifications when someone donates!

### Webhook for Advanced Users (Optional):

If you want to automatically log donations to a database or send custom thank-you emails, you can set up webhooks. (Advanced - not required)

---

## 💰 Stripe Fees

Stripe charges per transaction:
- **Domestic cards:** 2.9% + $0.30
- **International cards:** 3.9% + $0.30

**Example:**
- $100 donation → You receive $96.80
- $50 donation → You receive $48.25
- $300 donation → You receive $291.00

These fees are industry-standard and cover payment processing, security, and fraud protection.

---

## 📊 Tracking Donations

### View Donations in Stripe:

1. Go to **Payments** in dashboard
2. See all donations with:
   - Donor name
   - Amount
   - Date/time
   - Email
   - Payment method

### Export Data:

1. Click **"Export"** button
2. Choose date range
3. Download as CSV
4. Use for tax records, thank-you letters, etc.

### Reports:

1. Go to **Reports** in dashboard
2. View:
   - Total donations
   - Average donation amount
   - Donation trends over time
   - Top donors

---

## 🔒 Security & Compliance

### PCI Compliance:
✅ Stripe handles all PCI compliance for you  
✅ You never see or store card numbers  
✅ All data is encrypted  

### Tax Considerations:
- Stripe doesn't issue 1099s automatically
- You may need to track donors for tax deduction letters
- Consult with accountant about nonprofit status

---

## 🎁 Suggested Amounts vs. Custom Amounts

### Current Setup:
Donors can choose ANY amount (with $10 minimum)

### To Set Fixed Amounts Only:

In Stripe Product settings:
1. Uncheck "Customer chooses price"
2. Create multiple products:
   - $50 Donation
   - $100 Donation
   - $150 Donation
   - $300 Donation
3. Create payment link for each
4. Update website with multiple buttons

---

## 🧪 Testing Before Going Live

### Use Test Mode:

1. In Stripe Dashboard, toggle to **"Test mode"** (top right)
2. Create test payment link
3. Test with these card numbers:
   - **Success:** 4242 4242 4242 4242
   - **Decline:** 4000 0000 0000 0002
   - Any future expiry date, any CVC

4. When ready, switch to **"Live mode"**
5. Create real payment link
6. Update website

---

## 📱 Mobile-Friendly

Stripe Payment Links are automatically mobile-responsive!

✅ Works on iPhone  
✅ Works on Android  
✅ Apple Pay supported  
✅ Google Pay supported  

---

## 🆘 Troubleshooting

### "Payment link not working"
- Make sure you're in **Live mode** (not Test mode)
- Check the URL is complete and correct
- Clear browser cache

### "Donors can't see custom amount"
- In Product settings, ensure **"Customer chooses price"** is checked
- Save and recreate payment link

### "Not receiving notifications"
- Check Settings → Notifications
- Verify email address is correct
- Check spam folder

### "Need to refund a donation"
1. Go to **Payments**
2. Find the payment
3. Click **"Refund"**
4. Enter amount (full or partial)
5. Confirm

---

## 📋 Quick Setup Checklist

- [ ] Log into Stripe Dashboard
- [ ] Create "Donation" product
- [ ] Enable "Customer chooses price"
- [ ] Set $10 minimum
- [ ] Add suggested amounts ($50, $100, $150, $300)
- [ ] Create payment link
- [ ] Copy payment link URL
- [ ] Open community.html
- [ ] Replace `href="#"` with your Stripe link
- [ ] Save file
- [ ] Test donation flow
- [ ] Switch to Live mode
- [ ] Enable email notifications
- [ ] Customize branding (optional)
- [ ] Upload to website

---

## 🎉 You're Ready!

Once you complete these steps:

✅ Donors can contribute any amount  
✅ Secure payment processing  
✅ Automatic email receipts  
✅ You get instant notifications  
✅ Professional checkout experience  
✅ Mobile-friendly  
✅ Track all donations in dashboard  

---

## 💬 Need Help?

**Stripe Support:**
- Help center: https://support.stripe.com
- Phone: 1-888-926-2289
- Email: support@stripe.com
- Live chat in dashboard

**Your Current Setup:**
- **Phone:** (562) 685-1969
- **Email:** info@nzhomeimprovements.com

---

## 🔗 Useful Stripe Links

- **Dashboard:** https://dashboard.stripe.com
- **Payment Links:** https://dashboard.stripe.com/payment-links
- **Products:** https://dashboard.stripe.com/products
- **Settings:** https://dashboard.stripe.com/settings
- **Test Cards:** https://stripe.com/docs/testing

---

**Last Updated:** 2024  
**Setup Time:** 10-15 minutes  
**Cost:** Free (2.9% + $0.30 per transaction)  
**Difficulty:** Easy ✅
