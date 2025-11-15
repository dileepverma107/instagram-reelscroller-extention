# 🏗️ Build Instructions - Insta Reels Scroller

This document provides comprehensive instructions for building, testing, and packaging the Insta Reels Scroller extension.

---

## 📋 Prerequisites

- **Chrome/Edge Browser** (Version 88+)
- **Basic understanding** of Chrome extensions
- **Text editor** or IDE
- **Git** (optional, for version control)

---

## 🚀 Development Setup

### 1. Clone or Download the Repository

```bash
# If using Git
git clone https://github.com/yourusername/insta-reels-scroller.git
cd insta-reels-scroller

# Or download and extract the ZIP file
```

### 2. Project Structure

Verify your project has this structure:

```
insta-reels-scroller/
├── manifest.json
├── background.js
├── contentScript.js
├── content.css
├── popup/
│   ├── popup.html
│   ├── popup.css
│   └── popup.js
├── options/
│   ├── options.html
│   ├── options.css
│   └── options.js
├── icons/
│   ├── icon16.png
│   ├── icon32.png
│   ├── icon48.png
│   ├── icon128.png
│   └── create-icons.html
├── README.md
└── BUILD.md (this file)
```

### 3. Generate Icons

**Option A: Use the Icon Generator**

1. Open `icons/create-icons.html` in your browser
2. Click "Generate All Icons"
3. Download each icon using the download buttons
4. Save them in the `icons/` directory

**Option B: Create Your Own Icons**

Use any design tool (Figma, Photoshop, etc.) to create:
- `icon16.png` (16×16 pixels)
- `icon32.png` (32×32 pixels)
- `icon48.png` (48×48 pixels)
- `icon128.png` (128×128 pixels)

**Design Guidelines:**
- Use the extension's color scheme (purple gradient: #667eea to #764ba2)
- Include a recognizable film/reel symbol
- Ensure good contrast for visibility
- Make sure they look good on both light and dark backgrounds

**Option C: Use Online Icon Generator**

1. Create a single 512×512 source image
2. Use https://www.favicon-generator.org/ or similar
3. Upload your image and generate all sizes
4. Download and save to `icons/` folder

---

## 🧪 Testing the Extension

### Load as Unpacked Extension

1. **Open Chrome Extensions Page**
   - Navigate to `chrome://extensions/`
   - Or Menu → More Tools → Extensions

2. **Enable Developer Mode**
   - Toggle the switch in the top-right corner

3. **Load Extension**
   - Click "Load unpacked"
   - Select your project directory
   - Extension should appear with your icon

4. **Verify Installation**
   - Check for any errors in the extensions page
   - Click the extension icon - popup should open
   - Check that icon appears in toolbar

### Testing Checklist

#### Basic Functionality
```
☐ Extension loads without errors
☐ Icon appears in toolbar
☐ Popup opens and displays correctly
☐ Options page opens from popup
☐ All UI elements are visible and styled
```

#### Core Features
```
☐ Navigate to Instagram Reels
☐ Enable extension in popup
☐ Play a reel to completion
☐ Verify auto-scroll to next reel
☐ Check HUD appears on page
☐ Test pause/resume functionality
☐ Verify scroll counter increments
```

#### Keyboard Shortcuts
```
☐ Ctrl+Shift+S toggles master switch
☐ Ctrl+Shift+P pauses/resumes
☐ Ctrl+Shift+N skips to next reel
☐ Space pauses while on Instagram page
```

#### Settings Persistence
```
☐ Change settings in popup
☐ Close popup and reopen
☐ Verify settings persisted
☐ Reload extension
☐ Check settings still saved
```

#### Error Handling
```
☐ Test on non-reels Instagram pages
☐ Test with extension disabled
☐ Test with rate limits reached
☐ Test with invalid settings
☐ Verify graceful error handling
```

### Debugging

#### View Console Logs

**Background Service Worker:**
```
1. Go to chrome://extensions/
2. Find your extension
3. Click "service worker" link under extension name
4. Console opens with background script logs
```

**Content Script:**
```
1. Open Instagram in a tab
2. Press F12 to open DevTools
3. Go to Console tab
4. Filter for "Insta Reels Scroller" messages
```

**Popup:**
```
1. Right-click extension icon
2. Select "Inspect popup"
3. DevTools opens for popup
```

#### Common Issues

**Extension not loading:**
- Check manifest.json for syntax errors
- Verify all file paths are correct
- Check browser console for errors

**Features not working:**
- Check content script is injecting (DevTools → Sources)
- Verify permissions in manifest.json
- Check background service worker is running

**UI not displaying correctly:**
- Clear browser cache
- Check CSS file paths
- Verify HTML structure

---

## 📦 Building for Production

### Pre-Release Checklist

```
☐ All features tested and working
☐ No console errors
☐ All icons present and correct
☐ Version number updated in manifest.json
☐ README.md is up to date
☐ Code is clean and commented
☐ No sensitive data or API keys in code
☐ Privacy policy is accurate
```

### Create Production Build

#### Option 1: Manual ZIP Creation

**On Windows:**
```powershell
# Navigate to project directory
cd path\to\insta-reels-scroller

# Create clean directory
mkdir build
xcopy /E /I /EXCLUDE:exclude.txt . build

# Remove unnecessary files from build
cd build
del /S *.md .git* .DS_Store

# Create ZIP
# Right-click build folder → Send to → Compressed (zipped) folder
```

**On macOS/Linux:**
```bash
# Navigate to project directory
cd path/to/insta-reels-scroller

# Create clean directory
mkdir build
rsync -av --exclude='*.md' --exclude='.git*' --exclude='.DS_Store' \
  --exclude='node_modules' --exclude='*.log' . build/

# Create ZIP
cd build
zip -r insta-reels-scroller-v1.0.0.zip .
```

#### Option 2: Using Build Script

Create `build.sh` (macOS/Linux) or `build.bat` (Windows):

**build.sh:**
```bash
#!/bin/bash

VERSION="1.0.0"
BUILD_DIR="build"
OUTPUT_FILE="insta-reels-scroller-v${VERSION}.zip"

# Clean previous build
rm -rf $BUILD_DIR
rm -f $OUTPUT_FILE

# Create build directory
mkdir -p $BUILD_DIR

# Copy necessary files
cp manifest.json $BUILD_DIR/
cp background.js $BUILD_DIR/
cp contentScript.js $BUILD_DIR/
cp content.css $BUILD_DIR/
cp -r popup $BUILD_DIR/
cp -r options $BUILD_DIR/
cp -r icons $BUILD_DIR/

# Remove icon generator HTML
rm -f $BUILD_DIR/icons/create-icons.html

# Create ZIP
cd $BUILD_DIR
zip -r ../$OUTPUT_FILE .
cd ..

echo "✅ Build complete: $OUTPUT_FILE"
```

**build.bat:**
```batch
@echo off
SET VERSION=1.0.0
SET BUILD_DIR=build
SET OUTPUT_FILE=insta-reels-scroller-v%VERSION%.zip

REM Clean previous build
rmdir /S /Q %BUILD_DIR% 2>nul
del /Q %OUTPUT_FILE% 2>nul

REM Create build directory
mkdir %BUILD_DIR%

REM Copy files
copy manifest.json %BUILD_DIR%\
copy background.js %BUILD_DIR%\
copy contentScript.js %BUILD_DIR%\
copy content.css %BUILD_DIR%\
xcopy /E /I popup %BUILD_DIR%\popup
xcopy /E /I options %BUILD_DIR%\options
xcopy /E /I icons %BUILD_DIR%\icons

REM Remove unnecessary files
del %BUILD_DIR%\icons\create-icons.html

echo ✅ Build directory ready: %BUILD_DIR%
echo Create ZIP manually or use a tool like 7-Zip
```

Make executable (macOS/Linux):
```bash
chmod +x build.sh
./build.sh
```

### Verify Build Package

Before submitting, verify your ZIP contains:

```
✓ manifest.json
✓ background.js
✓ contentScript.js
✓ content.css
✓ popup/ (html, css, js)
✓ options/ (html, css, js)
✓ icons/ (all 4 PNG files)
✗ No .md files
✗ No .git files
✗ No development tools
✗ No node_modules
```

**Size Check:**
- Total package should be under 5 MB (Chrome Web Store limit)
- Typical size: 100-500 KB

---

## 🌐 Chrome Web Store Submission

### Prerequisites

1. **Developer Account**
   - Register at [Chrome Web Store Developer Dashboard](https://chrome.google.com/webstore/devconsole)
   - Pay one-time $5 registration fee

2. **Required Assets**
   - Extension ZIP file
   - At least 1 screenshot (1280×800 or 640×400 recommended)
   - Small tile icon (440×280, optional)
   - Detailed description (minimum 132 characters)
   - Privacy policy (required for extensions with permissions)

### Create Store Listing Assets

#### Screenshots (Recommended: 3-5 images)

**Suggested screenshots:**
1. **Hero Shot:** Extension popup with all controls visible
2. **In Action:** HUD overlay on Instagram showing auto-scroll
3. **Options Page:** Advanced settings interface
4. **Stats View:** Session counter and statistics
5. **Keyboard Shortcuts:** Visual guide to shortcuts

**Tools for screenshots:**
- Windows: Snipping Tool or Snip & Sketch
- macOS: Cmd+Shift+4
- Chrome: Built-in screenshot (Ctrl+Shift+P → "screenshot")

**Screenshot specifications:**
- Resolution: 1280×800 pixels (or 640×400)
- Format: PNG or JPEG
- Max file size: 1 MB each
- Show actual extension UI

#### Promotional Tile (Optional)

- Size: 440×280 pixels
- Format: PNG or JPEG
- Shows extension branding/logo
- Used in featured sections

### Store Listing Content

#### Short Description (132 characters max)
```
Auto-advance Instagram Reels when they finish. Smart, configurable, privacy-focused scrolling for desktop users.
```

#### Detailed Description (Best practices)
```markdown
🎬 Insta Reels Scroller - Your Smart Reel Navigator

Automatically advance to the next Instagram Reel when the current one finishes. 
No more manual scrolling!

✨ KEY FEATURES
• Auto-scroll to next reel when current finishes
• Configurable delay (0-10 seconds)
• Multiple scroll speeds (Fast/Normal/Slow)
• Beautiful on-page status display
• Session counter and statistics
• Keyboard shortcuts for control

⚡ SMART & SAFE
• Rate limiting prevents bot-like behavior
• Privacy-focused (zero data collection)
• Works only when you want it to
• Respects Instagram's user experience

⌨️ KEYBOARD SHORTCUTS
• Ctrl+Shift+S - Toggle on/off
• Ctrl+Shift+P - Pause/Resume
• Ctrl+Shift+N - Skip to next
• Space - Quick pause

🔒 PRIVACY GUARANTEE
• No data collection or tracking
• No access to your credentials
• Everything stays on your device
• Minimal permissions requested

🎛️ ADVANCED FEATURES
• URL whitelist/blacklist filters
• Content-based filtering
• Import/export settings
• Detailed usage statistics

Perfect for content creators, marketers, and anyone who watches lots of Reels!

Note: Use responsibly. This tool is for personal convenience and should not be 
used to violate Instagram's Terms of Service.
```

#### Category
Choose: **Productivity** or **Social & Communication**

#### Language
Select all languages your extension supports

### Privacy Policy

**Required sections:**
1. What data is collected (in this case: none)
2. How data is used
3. Data sharing practices
4. User rights
5. Contact information

**Example privacy policy content:**

```markdown
# Privacy Policy for Insta Reels Scroller

Last Updated: November 2025

## Data Collection
Insta Reels Scroller does NOT collect any personal data. We do not track, 
store, or transmit any information about your usage, browsing history, or 
Instagram activity.

## Local Storage
The extension stores your preferences locally on your device using Chrome's 
storage API. This data never leaves your computer.

## Permissions
We request only the minimum permissions necessary:
- storage: Save your settings locally
- activeTab: Interact with Instagram when you activate the extension
- scripting: Enable auto-scroll functionality
- instagram.com: Function only on Instagram pages

## Analytics
Analytics are disabled by default. If you opt in, we collect only:
- Number of scrolls (count only, no context)
- Extension version
- Browser type
No personally identifiable information is ever collected.

## Contact
Questions? Email: privacy@instareelsscroller.com
```

Host this privacy policy on:
- GitHub Pages (free)
- Your own website
- Google Docs (set to public)

### Submission Steps

1. **Login to Developer Dashboard**
   - Go to [Chrome Web Store Developer Dashboard](https://chrome.google.com/webstore/devconsole)

2. **Create New Item**
   - Click "New Item"
   - Upload your ZIP file
   - Wait for upload to complete

3. **Fill Store Listing**
   - Add detailed description
   - Upload screenshots
   - Add promotional images (if available)
   - Set category and language
   - Add privacy policy URL

4. **Distribution Settings**
   - Visibility: Public, Unlisted, or Private
   - Pricing: Free (recommended for v1.0)
   - Regions: Choose where to publish

5. **Submit for Review**
   - Review all information
   - Click "Submit for review"
   - Wait for Google's review (1-3 days typically)

### Post-Submission

**Review Process:**
- Usually takes 1-3 business days
- May request changes or clarifications
- Address any reviewer feedback promptly

**After Approval:**
- Extension goes live automatically
- Appears in search results
- Monitor reviews and ratings
- Respond to user feedback

---

## 🔄 Updating the Extension

### Version Updates

1. **Update version in manifest.json**
   ```json
   "version": "1.1.0"
   ```

2. **Create changelog**
   - Document all changes
   - Include bug fixes and new features
   - Update README.md

3. **Test thoroughly**
   - Test new features
   - Verify existing functionality still works
   - Check for breaking changes

4. **Build new package**
   ```bash
   ./build.sh  # Use your build script
   ```

5. **Submit update**
   - Go to Developer Dashboard
   - Click on your extension
   - Upload new ZIP
   - Update store listing if needed
   - Submit for review

### Automatic Updates

Once published on Chrome Web Store, users receive updates automatically:
- Chrome checks for updates every few hours
- Updates install when browser restarts
- Users can manually trigger update check

---

## 🎯 Best Practices

### Code Quality
- ✓ Use consistent formatting
- ✓ Add comments for complex logic
- ✓ Handle errors gracefully
- ✓ Validate user inputs
- ✓ Use semantic variable names

### Performance
- ✓ Minimize content script size
- ✓ Use efficient DOM queries
- ✓ Debounce frequent events
- ✓ Clean up event listeners
- ✓ Avoid memory leaks

### Security
- ✓ Request minimal permissions
- ✓ Validate all user inputs
- ✓ Use HTTPS for external resources
- ✓ No eval() or unsafe innerHTML
- ✓ Content Security Policy compliant

### User Experience
- ✓ Clear, helpful error messages
- ✓ Responsive UI design
- ✓ Keyboard accessibility
- ✓ Intuitive controls
- ✓ Good default settings

---

## 📚 Additional Resources

### Official Documentation
- [Chrome Extension Docs](https://developer.chrome.com/docs/extensions/)
- [Manifest V3 Migration](https://developer.chrome.com/docs/extensions/mv3/intro/)
- [Chrome Web Store Policies](https://developer.chrome.com/docs/webstore/program-policies/)

### Tools
- [Extension Reloader](https://chrome.google.com/webstore/detail/extensions-reloader/fimgfedafeadlieiabdeeaodndnlbhid) - Auto-reload during development
- [Chrome DevTools](https://developer.chrome.com/docs/devtools/) - Debugging
- [Favicon Generator](https://www.favicon-generator.org/) - Create icons

### Community
- [Stack Overflow - chrome-extension tag](https://stackoverflow.com/questions/tagged/chrome-extension)
- [r/chrome_extensions](https://reddit.com/r/chrome_extensions)
- [Chrome Extension Discord](https://discord.gg/chrome-extensions)

---

## ❓ FAQ

**Q: Do I need to know how to code to build this?**
A: The extension is already coded. You just need to package and test it.

**Q: How long does Chrome Web Store review take?**
A: Typically 1-3 business days, but can vary.

**Q: Can I publish on other browsers?**
A: Yes! The extension can be adapted for Firefox and Edge with minor changes.

**Q: What if my submission is rejected?**
A: Address the reviewer's feedback and resubmit. Common issues are privacy policy or permission justification.

**Q: How do I monetize my extension?**
A: Chrome Web Store supports paid extensions, but consider offering free with optional donations.

---

## 🆘 Troubleshooting Build Issues

### ZIP file too large
- Remove development files (.md, .git)
- Compress images
- Remove unused code

### Manifest errors
- Validate JSON syntax
- Check all file paths exist
- Verify permission names

### Icons not showing
- Verify all icon sizes present
- Check PNG format
- Ensure correct paths in manifest

### Extension won't load
- Check manifest.json syntax
- Verify all required files present
- Look for errors in console

---

**Ready to build?** Follow the steps above and you'll have your extension packaged and ready for the Chrome Web Store! 🚀

For questions or issues, please open a GitHub issue or contact support.

Good luck! 🎬✨

