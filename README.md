# NZ Home Improvement & Remodeling Website

Professional website for NZ Home Improvement & Remodeling business.

## 🌐 Domain
**nzhomeimprovements.com** (registered with GoDaddy)

## 📋 Features

- 5 Professional Pages:
  - **Home** - Hero section with call-to-action
  - **Services** - Detailed service descriptions (Kitchen, Bathroom, Painting, Flooring, Renovations, Repairs)
  - **Projects** - Portfolio gallery with filtering
  - **About Us** - Company story, values, and process
  - **Contact** - Contact form and business information

- Responsive Design (Mobile, Tablet, Desktop)
- Professional Color Scheme (Navy Blue, White, Charcoal, Gold)
- Contact Form with Validation
- Phone Number: (562) 685-1969
- Email: info@nzhomeimprovements.com

## 🚀 Free Hosting Options

### Option 1: GitHub Pages (Recommended)

**Cost:** $0/month  
**Difficulty:** Easy

1. Create a GitHub account at https://github.com
2. Create a new repository named `nzhomeimprovements-website`
3. Upload all website files to the repository
4. Go to Settings → Pages
5. Enable GitHub Pages (select main branch)
6. Your site will be live at: `https://[username].github.io/nzhomeimprovements-website`

**Connect Your Domain (GoDaddy):**
1. In GitHub Pages settings, add custom domain: `www.nzhomeimprovements.com`
2. In GoDaddy DNS settings, add:
   - **CNAME Record:** `www` → `[username].github.io`
   - **A Records** (for root domain):
     - `185.199.108.153`
     - `185.199.109.153`
     - `185.199.110.153`
     - `185.199.111.153`

### Option 2: Netlify

**Cost:** $0/month  
**Difficulty:** Very Easy

1. Go to https://netlify.com and sign up
2. Drag and drop your website folder
3. Your site is live instantly!
4. Connect your GoDaddy domain in Netlify settings

### Option 3: Vercel

**Cost:** $0/month  
**Difficulty:** Easy

1. Go to https://vercel.com and sign up
2. Import your website files
3. Connect your domain in Vercel settings

## 📁 File Structure

```
NZHomeImprovement/
├── index.html          # Homepage
├── services.html       # Services page
├── projects.html       # Projects gallery
├── about.html          # About us page
├── contact.html        # Contact page
├── css/
│   └── style.css       # Main stylesheet
├── js/
│   └── script.js       # JavaScript functionality
├── images/             # (Create this folder for your photos)
└── README.md           # This file
```

## 🖼️ Adding Your Photos

1. Create an `images` folder in the main directory
2. Add your project photos (kitchen, bathroom, renovation photos)
3. Update the placeholder images in the HTML files:
   - Replace `<div class="placeholder-image">Text</div>`
   - With `<img src="images/your-photo.jpg" alt="Description">`

**Recommended Image Sizes:**
- Project photos: 800x600px
- Hero/Header images: 1920x600px
- Format: JPG (for photos), PNG (for logos)

## ✏️ How to Update Content

### Change Contact Information
Edit these files:
- `contact.html` - Contact form and info
- `index.html`, `services.html`, `projects.html`, `about.html` - Footer section

### Add More Services
1. Open `services.html`
2. Copy a `.service-detail` section
3. Paste and modify the content

### Add More Projects
1. Open `projects.html`
2. Copy a `.project-card` div
3. Update the category, title, and description
4. Add your project photo

### Change Colors
1. Open `css/style.css`
2. Find `:root` section at the top
3. Modify the color variables:
   ```css
   --primary-color: #1e3a5f;    /* Navy Blue */
   --secondary-color: #d4af37;   /* Gold */
   --accent-color: #34495e;      /* Charcoal */
   ```

## 📧 Contact Form Setup

The contact form currently stores submissions in the browser console. To receive actual emails, you need to connect it to an email service:

### Option 1: Formspree (Easiest)
1. Go to https://formspree.io
2. Sign up and create a new form
3. In `contact.html`, add to the `<form>` tag:
   ```html
   <form action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
   ```

### Option 2: Web3Forms
1. Go to https://web3forms.com
2. Get your access key
3. Add hidden input to form:
   ```html
   <input type="hidden" name="access_key" value="YOUR_ACCESS_KEY">
   ```

### Option 3: Google Forms
1. Create a Google Form
2. Embed it in your contact page
3. Receive submissions in Google Sheets

## 🔧 Technical Details

**Technologies Used:**
- HTML5
- CSS3 (with CSS Grid and Flexbox)
- Vanilla JavaScript (no frameworks)
- Google Fonts (Montserrat & Open Sans)

**Browser Support:**
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## 📱 Mobile Responsive

The website automatically adjusts to all screen sizes:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (< 768px)

## 🎨 Design Features

- Professional color scheme
- Smooth animations and transitions
- Mobile-friendly navigation menu
- Project filtering system
- Form validation
- Hover effects
- Smooth scrolling

## 📞 Support

If you need help with any updates or changes, refer to this README or search for HTML/CSS tutorials online.

## 📋 Next Steps

1. **Add Your Photos** - Replace placeholder images with actual project photos
2. **Choose Hosting** - Select GitHub Pages, Netlify, or Vercel
3. **Upload Website** - Follow hosting instructions above
4. **Connect Domain** - Point nzhomeimprovements.com to your hosting
5. **Setup Contact Form** - Connect to Formspree or Web3Forms
6. **Test Everything** - Check all pages on mobile and desktop
7. **Go Live!** - Share your website with customers

## 🎉 You're Ready!

Your professional website is complete and ready to publish. Total cost: **$0/month** for hosting!

---

**Website:** www.nzhomeimprovements.com  
**Phone:** (562) 685-1969  
**Email:** info@nzhomeimprovements.com
