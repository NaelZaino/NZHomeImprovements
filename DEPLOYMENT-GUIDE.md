# 🚀 Deployment Guide - NZ Home Improvement Website

This guide will walk you through publishing your website for **FREE** using GitHub Pages.

## ✅ Prerequisites

- Your website files (already created!)
- A GitHub account (free)
- Your GoDaddy domain (nzhomeimprovements.com)

---

## 📝 Step 1: Create GitHub Account

1. Go to https://github.com
2. Click **"Sign up"**
3. Choose a username (example: nzhomeimprovement)
4. Enter your email and create a password
5. Verify your account

---

## 📦 Step 2: Create Repository

1. After logging in, click the **"+"** icon (top right)
2. Select **"New repository"**
3. Repository settings:
   - **Name:** `website` (or any name you prefer)
   - **Description:** "NZ Home Improvement & Remodeling Website"
   - **Public** (must be public for free GitHub Pages)
   - ✅ Check "Add a README file"
4. Click **"Create repository"**

---

## 📤 Step 3: Upload Your Website Files

### Option A: Using GitHub Web Interface (Easiest)

1. In your new repository, click **"Add file"** → **"Upload files"**
2. Drag and drop ALL your website files:
   - index.html
   - services.html
   - projects.html
   - about.html
   - contact.html
   - css folder
   - js folder
   - README.md
   - (images folder - when you add photos)
3. Add a commit message: "Initial website upload"
4. Click **"Commit changes"**

### Option B: Using GitHub Desktop (Alternative)

1. Download GitHub Desktop: https://desktop.github.com
2. Clone your repository
3. Copy all website files into the repository folder
4. Commit and push changes

---

## 🌐 Step 4: Enable GitHub Pages

1. In your repository, go to **"Settings"** (top menu)
2. Scroll down to **"Pages"** section (left sidebar)
3. Under **"Source"**, select:
   - Branch: **main**
   - Folder: **/ (root)**
4. Click **"Save"**
5. Wait 2-3 minutes for deployment
6. Your website will be live at:
   ```
   https://[your-username].github.io/[repository-name]
   ```
   Example: `https://nzhomeimprovement.github.io/website`

**🎉 Your website is now live!**

---

## 🔗 Step 5: Connect Your Custom Domain (nzhomeimprovements.com)

### Part A: Configure GitHub Pages

1. Still in GitHub Pages settings (Settings → Pages)
2. Under **"Custom domain"**, enter: `www.nzhomeimprovements.com`
3. Click **"Save"**
4. ✅ Check **"Enforce HTTPS"** (after DNS propagates)

### Part B: Configure GoDaddy DNS

1. Log in to your GoDaddy account
2. Go to **"My Products"** → **"Domains"**
3. Find **nzhomeimprovements.com** and click **"DNS"**
4. Update your DNS records:

#### Add These Records:

**For www subdomain:**

| Type  | Name | Value                                      | TTL     |
|-------|------|--------------------------------------------|---------| 
| CNAME | www  | [your-username].github.io                  | 1 Hour  |

Example: `nzhomeimprovement.github.io`

**For root domain (optional but recommended):**

| Type | Name | Value              | TTL    |
|------|------|--------------------|--------|
| A    | @    | 185.199.108.153    | 1 Hour |
| A    | @    | 185.199.109.153    | 1 Hour |
| A    | @    | 185.199.110.153    | 1 Hour |
| A    | @    | 185.199.111.153    | 1 Hour |

5. **Delete any conflicting records** (old A records for @, old CNAME for www)
6. Click **"Save"**

### Part C: Wait for DNS Propagation

- DNS changes take **15 minutes to 48 hours** to propagate
- Usually works within 1-2 hours
- Check status at: https://www.whatsmydns.net

---

## ✅ Step 6: Verify Your Website

After DNS propagates, visit:
- https://www.nzhomeimprovements.com ✅
- https://nzhomeimprovements.com ✅

Both should show your website!

---

## 🔄 How to Update Your Website

Whenever you want to make changes:

1. Edit your local files
2. Go to your GitHub repository
3. Click **"Add file"** → **"Upload files"**
4. Upload the modified files (they will replace old versions)
5. Commit changes
6. Changes appear live within 1-2 minutes!

---

## 📧 Setup Contact Form Email (Optional)

Your contact form needs a backend service to send emails.

### Recommended: Formspree (Free)

1. Go to https://formspree.io
2. Sign up with your email
3. Click **"+ New Form"**
4. Name it "Contact Form"
5. Copy your form endpoint (like `https://formspree.io/f/abcd1234`)
6. Edit `contact.html` file
7. Find the `<form id="contactForm">` line
8. Change it to:
   ```html
   <form id="contactForm" action="https://formspree.io/f/YOUR_ID" method="POST">
   ```
9. Upload the updated `contact.html` to GitHub
10. Test the form - emails will go to your registered email!

**Free Plan Limits:**
- 50 submissions per month
- Perfect for a business starting out

### Alternative: Web3Forms

1. Go to https://web3forms.com
2. Enter your email to get access key
3. Add this hidden field inside your form:
   ```html
   <input type="hidden" name="access_key" value="YOUR_ACCESS_KEY">
   ```
4. Update form action to: `action="https://api.web3forms.com/submit"`

---

## 🖼️ Adding Your Project Photos

1. Create an `images` folder in your website directory
2. Add your photos (compressed for web):
   - Use JPG format
   - Resize to max 1200px width
   - Compress using https://tinypng.com
3. Update HTML files to reference your images:
   
   Replace:
   ```html
   <div class="placeholder-image">Kitchen Remodeling</div>
   ```
   
   With:
   ```html
   <img src="images/kitchen-remodel-1.jpg" alt="Modern Kitchen Remodeling">
   ```

4. Upload images folder to GitHub
5. Changes appear live within minutes!

---

## 🎨 Customization Tips

### Change Business Info
Edit these sections in all HTML files:
- Phone number: `(562) 685-1969`
- Email: `info@nzhomeimprovements.com`
- Service areas

### Change Colors
Edit `css/style.css`, find `:root` section:
```css
--primary-color: #1e3a5f;    /* Change navy blue */
--secondary-color: #d4af37;   /* Change gold */
```

### Add Google Analytics (Track Visitors)
1. Create account at https://analytics.google.com
2. Get your tracking code
3. Add to `<head>` section of all HTML pages

---

## 🛠️ Troubleshooting

### Website not showing up?
- Wait 24 hours for DNS propagation
- Clear browser cache (Ctrl+Shift+Delete)
- Try incognito/private browsing mode
- Check GitHub Pages settings show "Your site is live"

### Domain not working?
- Verify DNS settings in GoDaddy
- Use https://www.whatsmydns.net to check propagation
- Make sure CNAME record points to correct GitHub URL
- Wait up to 48 hours

### Contact form not working?
- Make sure you've added Formspree or Web3Forms integration
- Check browser console for errors (F12)
- Verify form action URL is correct

### Images not loading?
- Check file paths are correct
- Ensure images folder is uploaded to GitHub
- Verify image file names match HTML references (case-sensitive!)

---

## 📊 Cost Breakdown

| Service | Cost |
|---------|------|
| GitHub Pages Hosting | **$0/month** |
| Domain (GoDaddy) | ~$12-20/year (already paid) |
| SSL Certificate | **Free** (included with GitHub Pages) |
| Contact Form (Formspree) | **Free** (up to 50/month) |
| **Total Monthly Cost** | **$0** |

---

## 🎯 Next Steps Checklist

- [ ] Create GitHub account
- [ ] Create repository
- [ ] Upload website files
- [ ] Enable GitHub Pages
- [ ] Configure custom domain in GitHub
- [ ] Update GoDaddy DNS settings
- [ ] Wait for DNS propagation (1-24 hours)
- [ ] Test website at nzhomeimprovements.com
- [ ] Setup contact form with Formspree
- [ ] Add your project photos
- [ ] Enable HTTPS in GitHub Pages
- [ ] Test on mobile devices
- [ ] Share with friends and customers!

---

## 📞 Need Help?

If you get stuck:
1. Check GitHub Pages documentation: https://pages.github.com
2. Search YouTube for "GitHub Pages tutorial"
3. Ask in GitHub Community Forums

---

## 🎉 Congratulations!

You now have a professional website running for FREE! 

**Your website:** www.nzhomeimprovements.com  
**Hosting cost:** $0/month  
**Updates:** Free and instant via GitHub

---

**Last Updated:** 2024
