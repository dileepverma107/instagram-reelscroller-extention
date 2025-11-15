# ✅ Installation Checklist - Insta Reels Scroller

Follow these steps in order for a smooth installation.

---

## 📋 Pre-Installation

### ☑️ 1. Verify Files Present

Check that you have all these files:

```
✓ manifest.json
✓ background.js
✓ contentScript.js
✓ content.css
✓ popup/ (folder with 3 files)
✓ options/ (folder with 3 files)
✓ icons/ (folder)
```

**If any files are missing:** Re-download the extension package.

### ☑️ 2. Check Browser Compatibility

✓ **Chrome:** Version 88 or higher
✓ **Edge:** Version 88 or higher (Chromium-based)
✓ **Brave:** Latest version
✓ **Opera:** Latest version (Chromium-based)

**To check your Chrome version:**
1. Go to `chrome://settings/help`
2. Version should be 88+

---

## 🎨 Step 1: Generate Icons (Required)

**⚠️ IMPORTANT:** The extension will not work without icon files!

### Option A: Browser-Based Generator (Easiest) ⭐

1. Navigate to `icons/` folder
2. Open `create-icons.html` in your browser
3. Icons will auto-generate
4. Click "Download" under each icon:
   - icon16.png
   - icon32.png
   - icon48.png
   - icon128.png
5. Save all 4 files to the `icons/` folder

**Expected result:** 4 PNG files in `icons/` folder

### Option B: Python Script

**Requirements:** Python 3.x and Pillow library

```bash
# Install Pillow
pip install Pillow

# Run generator
cd icons
python generate-icons.py

# Verify
ls *.png
# Should show: icon16.png icon32.png icon48.png icon128.png
```

**Expected result:** 4 PNG files generated automatically

### Option C: Manual Creation

Use any image editor to create 4 PNG files:
- icon16.png (16×16 pixels)
- icon32.png (32×32 pixels)
- icon48.png (48×48 pixels)
- icon128.png (128×128 pixels)

See `icons/README.md` for design guidelines.

### ✓ Verification

After generating icons, verify:

```
icons/
  ✓ icon16.png (exists)
  ✓ icon32.png (exists)
  ✓ icon48.png (exists)
  ✓ icon128.png (exists)
```

**If icons are missing:** Extension will fail to load. Go back and complete this step.

---

## 🚀 Step 2: Load Extension in Chrome

### ☑️ 1. Open Extensions Page

**Method 1:** Type in address bar
```
chrome://extensions/
```

**Method 2:** Menu navigation
```
Chrome Menu (⋮) → More Tools → Extensions
```

### ☑️ 2. Enable Developer Mode

Look for "Developer mode" toggle in the **top-right corner**

✓ Click to enable (should turn blue/active)

### ☑️ 3. Load Unpacked Extension

1. Click **"Load unpacked"** button (appears after enabling Developer mode)
2. Navigate to the extension folder (the folder containing `manifest.json`)
3. Select the folder and click "Select Folder" or "Open"

### ☑️ 4. Verify Installation

You should see:
- ✅ Extension card appears with name "Insta Reels Scroller"
- ✅ Extension icon visible (purple gradient film reel)
- ✅ Version shows "1.0.0"
- ✅ Status shows "Enabled" or toggle is ON
- ✅ No red error messages

**Common errors and fixes:**

| Error | Solution |
|-------|----------|
| "Manifest file is missing or unreadable" | Make sure you selected the correct folder |
| "Icon file missing" | Complete Step 1 (Generate Icons) |
| "Invalid manifest" | Check manifest.json for typos |
| Extension doesn't appear | Try refreshing extensions page |

### ☑️ 5. Pin Extension to Toolbar (Recommended)

1. Click the puzzle icon (🧩) in Chrome toolbar
2. Find "Insta Reels Scroller"
3. Click the pin icon (📌) next to it
4. Extension icon now always visible in toolbar

---

## 🎯 Step 3: Configure Extension

### ☑️ 1. Open Extension Popup

Click the extension icon in your toolbar (🎬)

**Expected:** Popup opens showing:
- Header with gradient background
- Master toggle switch
- Auto-scroll toggle
- Delay slider
- Speed buttons
- Session statistics

**If popup doesn't open:**
- Check for console errors (F12 → Console)
- Verify popup files exist: `popup/popup.html`, `popup.css`, `popup.js`
- Try reloading extension

### ☑️ 2. Configure Basic Settings

**Recommended settings for first use:**

1. **Extension Enabled:** Toggle ON ✓
2. **Auto-Scroll:** Toggle ON ✓
3. **Delay:** Set to 2-3 seconds
4. **Scroll Speed:** Select "Normal"

### ☑️ 3. Open Options Page (Optional)

1. In popup, click "Advanced Settings" button
2. Options page opens in new tab
3. Explore advanced features:
   - URL filters
   - Rate limits
   - Privacy settings

**Expected:** Options page opens with tabbed interface

---

## 🎬 Step 4: Test on Instagram

### ☑️ 1. Navigate to Instagram Reels

Open in a new tab:
```
https://www.instagram.com/reels/
```

Or click on any individual Instagram reel.

**Note:** You must be logged into Instagram.

### ☑️ 2. Verify Extension Activation

Look for these indicators:
- ✅ HUD appears in top-right corner of page
- ✅ HUD shows "ON" status
- ✅ HUD displays "Count: 0"

**If HUD doesn't appear:**
- Check "Show HUD" is enabled in options
- Refresh the Instagram page (F5)
- Verify you're on a reels page (URL contains `/reels/` or `/reel/`)

### ☑️ 3. Test Auto-Scroll

1. **Play a reel** (should start automatically)
2. **Wait for it to finish** (don't manually scroll)
3. **Watch the countdown** in HUD: "Next: 3s... 2s... 1s..."
4. **Page should auto-scroll** to next reel
5. **Counter increments** in HUD: "Count: 1"

**Expected behavior:**
- Reel plays to end
- Short delay (2-3 seconds)
- Smooth scroll to next reel
- Next reel starts playing
- Counter increases

**If not working:**
- Check extension is enabled in popup
- Verify auto-scroll is ON
- Check you haven't hit rate limits
- Look for console errors (F12 → Console)
- Try different delay/speed settings

### ☑️ 4. Test Keyboard Shortcuts

With Instagram tab active:

| Shortcut | Expected Result |
|----------|----------------|
| `Ctrl+Shift+S` | Extension toggles on/off, HUD updates |
| `Ctrl+Shift+P` | Auto-scroll pauses, HUD shows "PAUSED" |
| `Space` | Same as above (quick pause) |
| `Ctrl+Shift+N` | Immediately scrolls to next reel |

**On Mac:** Use `Cmd` instead of `Ctrl`

---

## 🔍 Step 5: Verify Everything Works

### ☑️ Final Checklist

Run through this quick test:

- [ ] Extension icon visible in toolbar
- [ ] Popup opens when icon clicked
- [ ] Options page accessible from popup
- [ ] HUD appears on Instagram Reels
- [ ] Auto-scroll works when reel finishes
- [ ] Counter increments with each scroll
- [ ] Pause/resume works (Space key)
- [ ] Skip to next works (Ctrl+Shift+N)
- [ ] Settings save and persist
- [ ] No console errors

**If all checked:** ✅ Installation successful!

**If any issues:** See Troubleshooting section below

---

## 🐛 Troubleshooting

### Issue: Extension won't load

**Solutions:**
1. Verify all files present (especially manifest.json)
2. Check icons are generated (Step 1)
3. Ensure Developer Mode is enabled
4. Try reloading the extension:
   - Go to `chrome://extensions/`
   - Find extension
   - Click reload icon (🔄)

### Issue: Icons missing or broken

**Solutions:**
1. Re-generate icons using `icons/create-icons.html`
2. Verify 4 PNG files exist in `icons/` folder
3. Check file names exactly match:
   - icon16.png (lowercase, no spaces)
   - icon32.png
   - icon48.png
   - icon128.png
4. Reload extension after adding icons

### Issue: Popup doesn't open

**Solutions:**
1. Check popup files exist:
   ```
   popup/popup.html
   popup/popup.css
   popup/popup.js
   ```
2. Right-click extension icon → "Inspect popup"
3. Check console for errors
4. Verify manifest.json has correct popup path

### Issue: Not working on Instagram

**Solutions:**
1. Verify you're on Instagram Reels page
   - URL should contain `/reels/` or `/reel/`
2. Check extension is enabled (popup)
3. Refresh Instagram page (F5)
4. Check you're logged into Instagram
5. Look for HUD (top-right corner)
6. Try different Instagram reel URLs

### Issue: Auto-scroll not happening

**Solutions:**
1. Check both toggles are ON (popup)
2. Verify you're not paused (HUD should show "ON" not "PAUSED")
3. Check rate limits not reached
   - Open popup
   - See if counter is at limit
   - Go to options to adjust limits
4. Let reel play completely (don't manually scroll)
5. Try adjusting delay (maybe set higher)

### Issue: HUD not visible

**Solutions:**
1. Check "Show HUD" enabled in options
2. Refresh Instagram page
3. Verify you're on a reels page
4. Try scrolling to a reel
5. Check if HUD is off-screen (try zooming out)

### Issue: Settings not saving

**Solutions:**
1. Check Chrome storage permissions
2. Try exporting and re-importing settings
3. Clear extension data and reconfigure
4. Reload extension

### Issue: Keyboard shortcuts not working

**Solutions:**
1. Verify shortcuts configured:
   - Go to `chrome://extensions/shortcuts`
   - Find "Insta Reels Scroller"
   - Check shortcuts are set
2. Make sure Instagram tab is active
3. Check you're not typing in a text field
4. Try reconfiguring shortcuts

---

## 📊 Performance Check

After installation, monitor these metrics:

### Normal Performance:
- **Extension load time:** < 100ms
- **Popup open time:** < 50ms
- **Memory usage:** 5-10 MB
- **CPU usage:** < 1% when idle
- **Scrolling lag:** None

### Signs of Issues:
- ⚠️ Popup takes >1 second to open
- ⚠️ Chrome becomes slow after installation
- ⚠️ High memory usage (>50 MB)
- ⚠️ Scrolling is janky or laggy

**If performance issues:**
1. Check Chrome Task Manager (Shift+Esc)
2. Look for extension in list
3. See if using excessive resources
4. Try reloading extension
5. Check for conflicting extensions

---

## ✅ Installation Complete!

If you've completed all steps and tests pass, you're ready to use the extension!

### Next Steps:

1. **Explore Features**
   - Read `README.md` for complete documentation
   - Check out options page for advanced features
   - Try different delay and speed settings

2. **Customize Settings**
   - Set your preferred delay
   - Configure rate limits
   - Set up URL filters if needed
   - Customize keyboard shortcuts

3. **Learn Shortcuts**
   - Practice keyboard shortcuts
   - They're much faster than clicking!

4. **Enjoy Instagram Reels!** 🎬✨

---

## 📚 Additional Resources

- **User Guide:** See `README.md`
- **Quick Start:** See `QUICKSTART.md`
- **Build Guide:** See `BUILD.md` (for developers)
- **Technical Details:** See `SUMMARY.md`

---

## 🆘 Still Need Help?

1. Check console for error messages (F12 → Console)
2. Try with a fresh Chrome profile
3. Verify Chrome is up to date
4. Check if Instagram changed their interface
5. Review all documentation

---

**Installation should take about 5-10 minutes total.**

**Most common issue:** Forgetting to generate icons (Step 1)

**Quick test:** If popup opens and shows UI, you're 90% there!

---

Good luck and enjoy automated Instagram Reels browsing! 🚀

