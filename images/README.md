# Images Folder

## ⭐ Before & After Photos (Home page + Services page)

The home page service cards and every section of the Services page show a
drag-to-compare **Before / After slider**. They currently use AI-generated
sample images, marked with a small "Sample image" note. To show your real work, just **replace these files with
your own photos, keeping the exact same file names**:

| Service | Before photo | After photo |
|---|---|---|
| Kitchen Remodeling | `before-after/kitchen-before.jpg` | `before-after/kitchen-after.jpg` |
| Bathroom Remodeling | `before-after/bathroom-before.jpg` | `before-after/bathroom-after.jpg` |
| Interior Painting | `before-after/painting-before.jpg` | `before-after/painting-after.jpg` |
| Flooring Installation | `before-after/flooring-before.jpg` | `before-after/flooring-after.jpg` |
| Home Renovations | `before-after/renovations-before.jpg` | `before-after/renovations-after.jpg` |
| General Repairs | `before-after/repairs-before.jpg` | `before-after/repairs-after.jpg` |

Tips for great before/after shots:
- Take both photos **from the same spot, same angle, same zoom** (landscape / horizontal).
- Use **1200 x 800 px** (3:2 ratio) JPGs, compressed to under ~300 KB each.
- When all sliders show your own project photos, delete the `.ba-slider::after`
  rule at the bottom of `css/style.css` to remove the "Sample image" note.
- Turn on the room lights and open blinds for both shots.

## Logo files (`logo/`)
- `nz-logo-header.png` – logo used in the top navigation bar
- `favicon.png` / `apple-touch-icon.png` – browser tab and phone home-screen icons

---

Place your project photos in this folder.

## 📸 Recommended Image Guidelines

### Image Sizes
- **Project photos:** 800x600px or 1200x800px
- **Hero/Banner images:** 1920x1080px
- **Thumbnails:** 400x300px

### File Format
- **Photos:** JPG (smaller file size)
- **Graphics/Logos:** PNG (transparent background)
- **Icons:** SVG (scalable)

### File Naming
Use descriptive, lowercase names with hyphens:
- ✅ `kitchen-remodel-modern-white.jpg`
- ✅ `bathroom-renovation-master.jpg`
- ✅ `before-after-living-room.jpg`
- ❌ `IMG_1234.jpg`
- ❌ `Photo 1.jpg`

### Optimize Your Images

Before uploading, compress images to reduce load time:

1. **Online Tools (Free):**
   - https://tinypng.com
   - https://squoosh.app
   - https://compressor.io

2. **Target file size:**
   - Project photos: 100-300 KB
   - Hero images: 300-500 KB

### Folder Structure (Suggested)

```
images/
├── hero/
│   └── hero-background.jpg
├── kitchen/
│   ├── kitchen-1.jpg
│   ├── kitchen-2.jpg
│   └── kitchen-3.jpg
├── bathroom/
│   ├── bathroom-1.jpg
│   ├── bathroom-2.jpg
│   └── bathroom-3.jpg
├── painting/
│   ├── painting-1.jpg
│   └── painting-2.jpg
├── flooring/
│   ├── flooring-1.jpg
│   └── flooring-2.jpg
├── renovations/
│   ├── renovation-1.jpg
│   └── renovation-2.jpg
└── logo/
    └── company-logo.png
```

## 🖼️ How to Add Images to Your Website

### Example 1: Replace Placeholder in Projects

**Find this in projects.html:**
```html
<div class="placeholder-image">Modern Kitchen Remodel</div>
```

**Replace with:**
```html
<img src="images/kitchen/kitchen-1.jpg" alt="Modern Kitchen Remodel">
```

### Example 2: Add Hero Background

**In index.html, find the .hero section and add:**
```css
<section class="hero" style="background-image: url('images/hero/hero-background.jpg');">
```

### Example 3: Add Multiple Project Images

**Copy the project-card structure:**
```html
<div class="project-card" data-category="kitchen">
    <div class="project-image">
        <img src="images/kitchen/kitchen-modern-white.jpg" alt="Modern White Kitchen">
    </div>
    <div class="project-info">
        <h3>Modern White Kitchen</h3>
        <p class="project-type">Kitchen Remodeling</p>
        <p>Complete kitchen renovation with custom cabinets and quartz countertops.</p>
    </div>
</div>
```

## 📷 Where to Get Images

If you don't have project photos yet:

### 1. Use Your Own Photos
- Take photos of your completed projects
- Use a smartphone camera (most modern phones work great)
- Good lighting is key!
- Take "before and after" shots

### 2. Temporary Placeholders (Free Stock Photos)
Until you have your own photos, use free stock images:
- https://unsplash.com (search "kitchen remodeling")
- https://pexels.com (search "home renovation")
- https://pixabay.com (search "interior design")

**Note:** Replace stock photos with your actual work ASAP!

### 3. Hire a Photographer
- For best results, hire a professional photographer
- Take photos of your best 10-15 projects
- Cost: Usually $200-500 for a day shoot

## ✅ Checklist

Before uploading images:
- [ ] Images are properly sized (not too large)
- [ ] Images are compressed (< 300 KB each)
- [ ] File names are descriptive
- [ ] Images are relevant to your business
- [ ] You have permission/rights to use the images
- [ ] Images show your best work

---

**Once you add images, upload this entire `images` folder to your GitHub repository!**
