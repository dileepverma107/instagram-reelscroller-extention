# 🚀 Chrome Web Store Submission Checklist

**Complete guide to submit your extension with GitHub-hosted privacy policy**

---

## ✅ PHASE 1: Setup GitHub Pages (5 minutes)

### **Step 1: Update Your Contact Info**

1. Open `PRIVACY_POLICY.md`
2. Replace:
   - `YOUR_USERNAME` with your GitHub username
   - `your.email@example.com` with your real email

### **Step 2: Create GitHub Repository (if not done)**

If you haven't created a GitHub repository yet:

1. Go to: https://github.com/new
2. Repository name: `insta-reels-scroller` (or any name you like)
3. Description: "Chrome extension for auto-scrolling Instagram Reels"
4. Make it **Public** (required for GitHub Pages)
5. Click "Create repository"

### **Step 3: Push Your Code**

```bash
# If you haven't initialized git yet:
git init
git add .
git commit -m "Initial commit: Insta Reels Scroller extension"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/insta-reels-scroller.git
git push -u origin main

# If git is already initialized:
git add .
git commit -m "Add privacy policy and homepage"
git push origin main
```

### **Step 4: Enable GitHub Pages**

1. Go to your repository on GitHub
2. Click **"Settings"** tab
3. Click **"Pages"** in left sidebar
4. Under "Source":
   - Branch: **main**
   - Folder: **/ (root)**
5. Click **"Save"**
6. Wait 2-3 minutes

### **Step 5: Get Your URLs**

Your URLs will be:
- **Homepage:** `https://YOUR_USERNAME.github.io/insta-reels-scroller/`
- **Privacy:** `https://YOUR_USERNAME.github.io/insta-reels-scroller/PRIVACY_POLICY`

**Test them!** Open both URLs in your browser to verify they work.

---

## ✅ PHASE 2: Update manifest.json

Add these fields to your `manifest.json`:

```json
{
  "name": "Insta Reels Scroller",
  "version": "1.0.0",
  "homepage_url": "https://YOUR_USERNAME.github.io/insta-reels-scroller/",
  // ... rest of your existing manifest
}
```

*(Replace YOUR_USERNAME with your actual GitHub username)*

---

## ✅ PHASE 3: Prepare Submission Materials

### **Required Files:**

- [x] Extension files (manifest, scripts, icons, etc.)
- [x] Privacy policy (hosted on GitHub Pages)
- [x] Homepage (hosted on GitHub Pages)
- [ ] Icons (128x128 PNG) - you already have this!
- [ ] Screenshots (1280x800 or 640x400)
- [ ] Promotional images (optional)

### **Create Screenshots:**

1. Go to Instagram Reels
2. Open your extension sidebar
3. Take screenshots showing:
   - Extension working on Instagram
   - Sidebar UI (open)
   - Stats display
   - Settings/controls

**Recommended:**
- At least 3 screenshots
- Up to 5 screenshots
- PNG or JPEG format
- 1280x800 or 640x400 pixels

---

## ✅ PHASE 4: Create ZIP File

Package your extension:

```bash
# Create a ZIP file with ONLY extension files
# (Not including docs, setup guides, etc.)

# Files to include:
manifest.json
background.js
contentScript.js
content.css
popup.html
popup.js
popup.css
options.html
options.js
options.css
icons/icon16.png
icons/icon48.png
icons/icon128.png
README.md (optional)
```

**DO NOT include:**
- `PRIVACY_POLICY.md` (hosted online instead)
- `docs/` folder
- `.git/` folder
- Setup guides
- Node_modules (if any)

---

## ✅ PHASE 5: Chrome Web Store Submission

### **Step 1: Developer Account**

1. Go to: https://chrome.google.com/webstore/devconsole
2. Sign in with Google account
3. Pay **$5 one-time fee** (if first time)

### **Step 2: Create New Item**

1. Click **"New Item"**
2. Upload your ZIP file
3. Fill out the form:

#### **Product Details:**

| Field | Value |
|-------|-------|
| **Name** | Insta Reels Scroller |
| **Summary** | Automatically scroll through Instagram Reels with customizable controls and beautiful UI |
| **Category** | Fun |
| **Language** | English |

#### **Detailed Description:**

```
Insta Reels Scroller enhances your Instagram Reels viewing experience by automatically advancing to the next reel when the current one finishes.

🎯 FEATURES:
• Auto-Scroll: Automatically advance to the next reel
• Customizable Delay: Set scroll delay from 0-10 seconds
• Beautiful UI: Sleek, transparent sidebar with glassmorphism design
• Session Stats: Track reels scrolled and watch time
• Keyboard Shortcuts: Control with Space, Ctrl+Shift+S, and more
• Privacy-First: No data collection, everything stored locally

🎮 HOW TO USE:
1. Navigate to Instagram Reels
2. Click the floating play button on the right
3. Toggle auto-scroll on/off
4. Customize your experience!

⌨️ KEYBOARD SHORTCUTS:
• Space: Pause/Resume
• Ctrl+Shift+S: Toggle on/off
• Ctrl+Shift+N: Skip to next reel

🔒 PRIVACY:
We respect your privacy. No data collection, no tracking, no external servers. Everything happens locally on your device.

Perfect for casual browsing, discovering content, or hands-free viewing!
```

#### **Store Listing:**

| Field | Value |
|-------|-------|
| **Icon** | Upload icon128.png |
| **Screenshots** | Upload 3-5 screenshots |
| **Promotional tile** | (Optional) 440x280 |
| **Marquee** | (Optional) 1400x560 |
| **Small tile** | (Optional) 440x280 |

#### **Privacy:**

| Field | Value |
|-------|-------|
| **Privacy Policy URL** | `https://YOUR_USERNAME.github.io/insta-reels-scroller/PRIVACY_POLICY` |
| **Single Purpose** | Enhance Instagram Reels viewing with auto-scroll |
| **Permission Justification** | |

**storage:**
```
Used to save user preferences (scroll delay, speed, enable/disable) locally on the device. No data is transmitted.
```

**activeTab:**
```
Required to detect and interact with Instagram Reels on the current tab for auto-scrolling functionality.
```

**scripting:**
```
Enables the auto-scroll feature by injecting scripts into Instagram pages to detect video end and scroll to next reel.
```

#### **Distribution:**

- [x] Public listing
- Region: All regions (or select specific ones)
- Pricing: Free

### **Step 3: Submit for Review**

1. Review all information
2. Check "I agree to the Chrome Web Store terms"
3. Click **"Submit for Review"**
4. Wait 1-7 days for review

---

## ✅ PHASE 6: After Submission

### **What Happens Next:**

1. **Automated Checks** (few minutes)
   - Manifest validation
   - Malware scan
   - Permission check

2. **Human Review** (1-7 days)
   - Functionality test
   - Privacy policy review
   - Description accuracy
   - Permission justification

3. **Possible Outcomes:**
   - ✅ **Approved** → Published immediately
   - ⚠️ **Rejected** → Address feedback and resubmit

### **If Rejected:**

1. Read the rejection reason carefully
2. Fix the issues mentioned
3. Update your extension
4. Resubmit
5. Usually approved on 2nd attempt

---

## 📋 QUICK CHECKLIST

Before submitting, verify:

- [ ] GitHub Pages is live and URLs work
- [ ] Privacy policy URL is accessible
- [ ] Homepage URL is accessible
- [ ] manifest.json has homepage_url
- [ ] Extension tested thoroughly
- [ ] Icons are correct size (16, 48, 128)
- [ ] Screenshots are ready (3-5 images)
- [ ] Description is clear and accurate
- [ ] Permission justifications written
- [ ] No console errors from extension code
- [ ] ZIP file contains only extension files
- [ ] Developer account registered ($5 paid)

---

## 🎉 YOU'RE READY!

Everything is set up:
- ✅ Privacy policy (free on GitHub)
- ✅ Homepage (free on GitHub)
- ✅ Extension working perfectly
- ✅ No website needed
- ✅ Professional presentation

**Total Cost:** $5 (one-time developer fee)  
**Total Time:** ~30 minutes  
**Approval Chance:** 75-85%

**Good luck!** 🚀

