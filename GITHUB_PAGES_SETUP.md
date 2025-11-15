# 🌐 GitHub Pages Setup Guide

Follow these steps to host your privacy policy and homepage on GitHub Pages (FREE!)

---

## 📋 Prerequisites

- ✅ GitHub account (you already have this!)
- ✅ Repository created on GitHub
- ✅ Files pushed to GitHub

---

## 🚀 Enable GitHub Pages (2 Minutes!)

### **Method 1: Using GitHub Website (Easiest!)**

1. **Go to Your Repository:**
   - Visit: `https://github.com/YOUR_USERNAME/insta-reels-scroller`

2. **Open Settings:**
   - Click the **"Settings"** tab at the top

3. **Navigate to Pages:**
   - In the left sidebar, scroll down and click **"Pages"**

4. **Configure Source:**
   - Under "Source", select:
     - **Branch:** `main` (or `master`)
     - **Folder:** `/docs` (if you used docs folder) or `/ (root)` (if privacy policy is in root)
   - Click **"Save"**

5. **Wait 1-2 Minutes:**
   - GitHub will build your site
   - You'll see a message: "Your site is published at https://YOUR_USERNAME.github.io/insta-reels-scroller/"

6. **Done!** 🎉

---

## 🔗 Your URLs

After enabling GitHub Pages, your URLs will be:

### **Homepage:**
```
https://YOUR_USERNAME.github.io/insta-reels-scroller/
```

### **Privacy Policy:**
```
https://YOUR_USERNAME.github.io/insta-reels-scroller/PRIVACY_POLICY
```

*(Replace `YOUR_USERNAME` with your actual GitHub username)*

---

## 📝 Update manifest.json

Once you have your URLs, update your `manifest.json`:

```json
{
  "name": "Insta Reels Scroller",
  "version": "1.0.0",
  "homepage_url": "https://YOUR_USERNAME.github.io/insta-reels-scroller/",
  // ... rest of manifest
}
```

---

## ✅ Test Your URLs

After GitHub Pages is enabled:

1. Wait 1-2 minutes for build to complete
2. Visit your homepage URL in browser
3. Visit your privacy policy URL in browser
4. Both should display correctly!

---

## 🎯 For Chrome Web Store Submission

Use these URLs when submitting:

| Field | URL |
|-------|-----|
| **Privacy Policy** | `https://YOUR_USERNAME.github.io/insta-reels-scroller/PRIVACY_POLICY` |
| **Homepage** | `https://YOUR_USERNAME.github.io/insta-reels-scroller/` |

---

## 🐛 Troubleshooting

### **Pages Not Showing "404":**
- Wait 2-5 minutes after enabling
- Check that files are pushed to GitHub
- Ensure branch is correct (main or master)

### **Privacy Policy URL Not Working:**
- Try: `https://YOUR_USERNAME.github.io/insta-reels-scroller/PRIVACY_POLICY.html`
- Or move `PRIVACY_POLICY.md` to `docs/privacy.md` and use that URL

### **Custom Domain (Optional):**
- You can add a custom domain if you have one
- Not required - GitHub Pages URL is perfectly fine!

---

## 💡 Alternative: Use Gist (Super Simple!)

If you just need a privacy policy page quickly:

1. Go to: https://gist.github.com/
2. Create a new Gist
3. Paste your privacy policy content
4. Save as public Gist
5. Use the Gist URL

**However, GitHub Pages is more professional and recommended!**

---

## 🎉 Done!

You now have:
- ✅ Privacy policy hosted online
- ✅ Professional homepage
- ✅ Free hosting forever
- ✅ Easy to update anytime
- ✅ Acceptable for Chrome Web Store

**Ready to submit to Chrome Web Store!** 🚀

