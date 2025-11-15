# 🎬 Insta Reels Scroller

**A smart, privacy-focused Chrome extension that automatically advances to the next Instagram Reel when the current one finishes.**

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![Manifest](https://img.shields.io/badge/manifest-v3-green.svg)
![License](https://img.shields.io/badge/license-MIT-orange.svg)

---

## ✨ Features

### Core Functionality
- 🎯 **Smart Video Detection** - Automatically detects when a reel finishes using native HTML5 video events
- ⏱️ **Configurable Delay** - Set delay between 0-10 seconds before auto-scrolling
- 🚀 **Scroll Speed Control** - Choose between Fast, Normal, or Slow scroll speeds
- 🎨 **Beautiful On-Page HUD** - Unobtrusive status indicator showing extension state
- ⌨️ **Keyboard Shortcuts** - Control everything without touching your mouse

### User Experience
- 🔄 **Session Counter** - Track how many reels you've scrolled through
- 🎛️ **Advanced Filters** - Whitelist/blacklist URLs, filter by comments, and more
- 📊 **Rate Limiting** - Prevent bot-like behavior with hourly and session limits
- 💾 **Import/Export Settings** - Backup and restore your configuration
- 📱 **Responsive Design** - Beautiful UI that works on all screen sizes

### Privacy & Safety
- 🔒 **100% Privacy-Focused** - No data collection, no tracking, no external servers
- 🛡️ **Minimal Permissions** - Only requests what's absolutely necessary
- 🔐 **Local Storage Only** - All settings stored locally on your device
- ⚖️ **Terms Compliance** - Built with Instagram's ToS in mind

---

## 📦 Installation

### Option 1: Install from Chrome Web Store (Coming Soon)
1. Visit the Chrome Web Store
2. Search for "Insta Reels Scroller"
3. Click "Add to Chrome"

### Option 2: Install as Unpacked Extension (For Development)

1. **Download the Extension**
   ```bash
   git clone https://github.com/yourusername/insta-reels-scroller.git
   cd insta-reels-scroller
   ```

2. **Open Chrome Extensions Page**
   - Navigate to `chrome://extensions/`
   - Or click Menu → More Tools → Extensions

3. **Enable Developer Mode**
   - Toggle the "Developer mode" switch in the top-right corner

4. **Load the Extension**
   - Click "Load unpacked"
   - Select the extension directory
   - The extension icon should appear in your toolbar

5. **Pin the Extension** (Optional)
   - Click the puzzle icon in Chrome toolbar
   - Find "Insta Reels Scroller"
   - Click the pin icon to keep it visible

---

## 🚀 Quick Start

### First-Time Setup

1. **Navigate to Instagram Reels**
   - Go to https://www.instagram.com/reels/
   - Or click on any individual reel

2. **Open Extension Popup**
   - Click the extension icon in your toolbar
   - Or use keyboard shortcut `Ctrl+Shift+S` (or `Cmd+Shift+S` on Mac)

3. **Enable Auto-Scrolling**
   - Toggle "Extension Enabled" to ON
   - Toggle "Auto-Scroll" to ON
   - Adjust delay and speed to your preference

4. **Watch the Magic! 🎉**
   - Reels will automatically advance when they finish
   - Check the on-page HUD for real-time status

---

## ⌨️ Keyboard Shortcuts

| Shortcut | Action | Description |
|----------|--------|-------------|
| `Ctrl+Shift+S` | Toggle Master Switch | Enable/disable extension entirely |
| `Ctrl+Shift+P` | Pause/Resume | Temporarily pause auto-scrolling |
| `Ctrl+Shift+N` | Skip to Next | Immediately scroll to next reel |
| `Space` | Pause/Resume (On Page) | Pause while browsing Instagram |

> **Note:** On Mac, use `Cmd` instead of `Ctrl`

---

## 🎛️ Settings Guide

### Popup Controls

#### Master Toggle
- Enables or disables the entire extension
- When OFF, no automatic scrolling occurs

#### Auto-Scroll Toggle
- Controls automatic scrolling specifically
- Can be disabled while keeping extension active

#### Delay Slider (0-10 seconds)
- Time to wait after a reel ends before scrolling
- **Recommended:** 2-3 seconds for natural behavior
- Set to 0 for instant scrolling (less natural)

#### Scroll Speed
- **Fast:** Quick, instant scroll
- **Normal:** Smooth, natural scroll (recommended)
- **Slow:** Extra smooth, cinematic scroll

### Advanced Settings (Options Page)

#### General Settings
- Show/hide on-page HUD
- Set default delay and speed
- Configure basic behavior

#### URL Filters
- **Whitelist:** Only work on specific profiles/URLs
- **Blacklist:** Never work on specific profiles/URLs
- Useful for avoiding certain content

#### Content Filters
- **Disable on Private Profiles:** Skip private accounts
- **Max Comments Filter:** Skip viral posts (0 = disabled)

#### Rate Limits
- **Max Scrolls Per Hour:** Prevent excessive automation
- **Max Scrolls Per Session:** Session-wide limit
- **Recommended Settings:**
  - Per Hour: 50-100
  - Per Session: 300-500

#### Privacy Settings
- Enable/disable anonymous analytics (opt-in only)
- Export/import your settings
- Clear all extension data

---

## 🔧 Technical Details

### Architecture

```
insta-reels-scroller/
├── manifest.json           # Extension manifest (Manifest V3)
├── background.js           # Service worker for messaging
├── contentScript.js        # Main logic for Instagram pages
├── content.css             # Styles for HUD and notifications
├── popup/
│   ├── popup.html          # Extension popup interface
│   ├── popup.css           # Popup styles
│   └── popup.js            # Popup logic
├── options/
│   ├── options.html        # Options page interface
│   ├── options.css         # Options page styles
│   └── options.js          # Options page logic
├── icons/                  # Extension icons (16, 32, 48, 128)
└── README.md               # This file
```

### How It Works

#### 1. Video Detection
```javascript
// Content script attaches to video elements
video.addEventListener('ended', handleVideoEnd);

// Fallback: Monitor currentTime vs duration
video.addEventListener('timeupdate', checkIfNearEnd);
```

#### 2. Scrolling Mechanism
```javascript
// Find next reel element
const nextReel = findNextReel();

// Smooth scroll into view
nextReel.scrollIntoView({
  behavior: 'smooth',
  block: 'center'
});
```

#### 3. Messaging Flow
```
Popup/Options → Background Service Worker → Content Script
     ↑                                           ↓
     └───────────── State Updates ──────────────┘
```

### Permissions Explained

| Permission | Why We Need It |
|------------|----------------|
| `storage` | Store your settings locally |
| `activeTab` | Interact with Instagram tab when you click the icon |
| `scripting` | Inject content script into Instagram pages |
| `host_permissions` | Access Instagram.com to detect and scroll reels |

**We DO NOT request:**
- `cookies` - Don't access your login data
- `history` - Don't track your browsing
- `tabs` - Don't monitor all your tabs
- `webRequest` - Don't intercept network requests

---

## 🧪 Testing & Verification

### Manual Testing Steps

1. **Basic Functionality**
   ```
   ✓ Navigate to Instagram Reels
   ✓ Enable extension in popup
   ✓ Watch one complete reel
   ✓ Verify it auto-scrolls to next reel
   ✓ Check HUD shows correct status
   ```

2. **Keyboard Shortcuts**
   ```
   ✓ Press Ctrl+Shift+S to toggle on/off
   ✓ Press Ctrl+Shift+P to pause
   ✓ Press Ctrl+Shift+N to skip immediately
   ✓ Press Space while on page to pause
   ```

3. **Settings Persistence**
   ```
   ✓ Change settings in popup
   ✓ Close and reopen popup
   ✓ Verify settings persisted
   ✓ Refresh Instagram page
   ✓ Verify behavior matches settings
   ```

4. **Rate Limiting**
   ```
   ✓ Set low rate limits (e.g., 5 per hour)
   ✓ Let extension scroll 5 times
   ✓ Verify it stops after limit reached
   ✓ Check notification appears
   ```

5. **Error Handling**
   ```
   ✓ Navigate to non-reels Instagram page
   ✓ Verify extension doesn't activate
   ✓ Navigate back to reels
   ✓ Verify extension resumes working
   ```

### Known Limitations

- **Instagram UI Changes:** If Instagram updates their DOM structure, the extension may need updates
- **SPA Navigation:** Instagram's single-page app can sometimes delay detection
- **Video Loops:** Some reels loop instead of ending; extension handles this gracefully
- **Network Issues:** Slow connections may affect scroll timing

---

## 🏗️ Building for Distribution

### Create Production ZIP

```bash
# Create a clean build directory
mkdir build
cp -r *.js *.json *.css popup options icons build/

# Remove development files
cd build
rm -rf .git .gitignore README.md

# Create ZIP for Chrome Web Store
zip -r insta-reels-scroller-v1.0.0.zip .
```

### Chrome Web Store Submission

1. **Prepare Assets**
   - Extension ZIP file (max 5 MB)
   - Screenshots (1280x800 or 640x400)
   - Promotional images (optional)
   - Privacy policy (required for permissions)

2. **Create Developer Account**
   - Go to [Chrome Web Store Developer Dashboard](https://chrome.google.com/webstore/devconsole)
   - Pay one-time $5 registration fee

3. **Submit Extension**
   - Upload ZIP file
   - Fill in store listing details
   - Add screenshots and descriptions
   - Submit for review

4. **Review Process**
   - Usually takes 1-3 business days
   - Address any reviewer feedback
   - Once approved, extension goes live!

---

## ⚖️ Terms of Service & Legal

### Important Disclaimer

**This extension is provided for educational and convenience purposes only.**

⚠️ **Please be aware:**

- Instagram's Terms of Service generally **prohibit automated interactions**
- Using automation tools may result in:
  - Temporary or permanent account restrictions
  - Reduced reach or shadowbanning
  - Account suspension in severe cases

### Our Recommendations

✅ **Safe Usage:**
- Use conservative rate limits (default settings)
- Take regular breaks (don't run 24/7)
- Avoid extreme settings (instant scrolling, no delays)
- Only use for personal viewing
- Monitor your account health

❌ **Unsafe Usage:**
- Running continuously for hours
- Setting rate limits too high (>100/hour)
- Using on automated/bot accounts
- Attempting to game Instagram's algorithm

### Privacy Policy

**Data Collection:** NONE
- We don't collect any personal information
- We don't track your usage
- We don't access your Instagram credentials
- We don't send data to external servers

**Optional Analytics:** (Opt-in only)
- If you enable analytics, we collect:
  - Number of scrolls (count only)
  - Average settings (numbers only)
  - Extension version
  - Browser type
- We NEVER collect:
  - Instagram username
  - URLs visited
  - Content viewed
  - Any PII (Personally Identifiable Information)

---

## 🤝 Contributing

We welcome contributions! Here's how you can help:

### Reporting Bugs

1. Check existing issues first
2. Provide detailed reproduction steps
3. Include browser version and OS
4. Add screenshots if applicable

### Suggesting Features

1. Open an issue with [Feature Request] tag
2. Describe the feature and use case
3. Explain why it would be useful

### Pull Requests

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit PR with clear description

---

## 📝 Changelog

### Version 1.0.0 (November 2025)
- 🎉 Initial release
- ✨ Auto-scroll functionality
- 🎨 Beautiful popup and options UI
- ⌨️ Keyboard shortcuts
- 🔒 Privacy-focused design
- 📊 Session tracking and rate limiting
- 🎛️ Advanced filters and settings

---

## 🆘 Support & Help

### Common Issues

#### Extension Not Working
1. Verify you're on Instagram Reels page
2. Check extension is enabled in popup
3. Refresh the Instagram page
4. Check rate limits haven't been reached

#### Scrolling Too Fast/Slow
- Adjust delay slider (0-10 seconds)
- Change scroll speed (Fast/Normal/Slow)
- Try different combinations for your preference

#### HUD Not Showing
- Check "Show HUD" is enabled in options
- Verify HUD isn't covered by other elements
- Try refreshing the page

#### Settings Not Saving
- Make sure you click "Save Settings"
- Check browser console for errors
- Try clearing extension data and reconfiguring

### Need More Help?

- 📧 Email: support@instareelsscroller.com
- 🐛 Report Issues: GitHub Issues
- 💬 Discord: [Join our community](#)
- 📖 Wiki: [Full Documentation](#)

---

## 📄 License

MIT License - See LICENSE file for details

---

## 🙏 Acknowledgments

- Built with ❤️ for Instagram enthusiasts
- Thanks to all contributors and testers
- Inspired by the need for better UX while viewing Reels

---

## ⚡ Quick Links

- [Installation Guide](#-installation)
- [Quick Start](#-quick-start)
- [Keyboard Shortcuts](#️-keyboard-shortcuts)
- [Settings Guide](#️-settings-guide)
- [Privacy Policy](#privacy-policy)
- [Support](#-support--help)

---

**Remember:** Use responsibly and respect Instagram's community guidelines! 🎬✨

---

*Not affiliated with Instagram or Meta. All trademarks belong to their respective owners.*

