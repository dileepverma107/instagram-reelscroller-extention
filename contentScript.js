/**
 * Insta Reels Scroller - Content Script
 * Detects reel playback, handles auto-scrolling, and manages HUD
 */

class InstaReelsScroller {
  constructor() {
    this.settings = null;
    this.sessionData = null;
    this.currentVideo = null;
    this.scrollTimeout = null;
    this.isPaused = false;
    this.isScrolling = false;
    this.hudElement = null;
    this.nextScrollTime = null;
    this.observer = null;
    this.videoEndListener = null;
    this.timeUpdateListener = null;
    this.lastProcessedVideo = null;
    
    this.init();
  }
  
  async init() {
    console.log('Insta Reels Scroller: Initializing...');
    
    // Load settings
    await this.loadSettings();
    
    // Check if we're on a reels page
    if (!this.isReelsPage()) {
      console.log('Not on reels page, waiting...');
      this.observeURLChanges();
      return;
    }
    
    // Create HUD
    if (this.settings.showHUD) {
      this.createHUD();
    }
    
    // Start monitoring
    this.startMonitoring();
    
    // Listen for URL changes
    this.observeURLChanges();
    
    // Listen for keyboard shortcuts (Space for pause/resume)
    document.addEventListener('keydown', this.handleKeyboard.bind(this));
    
    console.log('Insta Reels Scroller: Initialized successfully');
  }
  
  isReelsPage() {
    return window.location.pathname.includes('/reels/') || 
           window.location.pathname.includes('/reel/');
  }
  
  async loadSettings() {
    const response = await chrome.runtime.sendMessage({ type: 'GET_SETTINGS' });
    this.settings = response.settings;
    
    const sessionResponse = await chrome.runtime.sendMessage({ type: 'GET_SESSION_DATA' });
    this.sessionData = sessionResponse.sessionData;
  }
  
  observeURLChanges() {
    let lastUrl = window.location.href;
    
    const checkURL = () => {
      const currentUrl = window.location.href;
      if (currentUrl !== lastUrl) {
        lastUrl = currentUrl;
        this.handleURLChange();
      }
    };
    
    // Use MutationObserver to detect SPA navigation
    const observer = new MutationObserver(checkURL);
    observer.observe(document.body, { childList: true, subtree: true });
    
    // Also use popstate for back/forward navigation
    window.addEventListener('popstate', checkURL);
  }
  
  handleURLChange() {
    console.log('URL changed:', window.location.href);
    
    if (this.isReelsPage()) {
      if (!this.observer) {
        this.startMonitoring();
      }
    } else {
      this.stopMonitoring();
    }
  }
  
  startMonitoring() {
    console.log('Starting video monitoring...');
    
    // Find current video
    this.findAndAttachToVideo();
    
    // Watch for DOM changes to catch new videos
    this.observer = new MutationObserver(() => {
      this.findAndAttachToVideo();
    });
    
    this.observer.observe(document.body, {
      childList: true,
      subtree: true
    });
  }
  
  stopMonitoring() {
    console.log('Stopping monitoring...');
    
    if (this.observer) {
      this.observer.disconnect();
      this.observer = null;
    }
    
    this.detachFromVideo();
    this.clearScrollTimeout();
    
    if (this.hudElement) {
      this.hudElement.remove();
      this.hudElement = null;
    }
    
    if (this.toggleButton) {
      this.toggleButton.remove();
      this.toggleButton = null;
    }
  }
  
  findAndAttachToVideo() {
    // Instagram reels are typically in video tags within article elements
    const videos = document.querySelectorAll('video');
    
    // Find the currently visible video (largest in viewport)
    let visibleVideo = null;
    let maxArea = 0;
    
    for (const video of videos) {
      const rect = video.getBoundingClientRect();
      const area = rect.width * rect.height;
      const isVisible = rect.top < window.innerHeight && rect.bottom > 0;
      
      if (isVisible && area > maxArea) {
        maxArea = area;
        visibleVideo = video;
      }
    }
    
    if (visibleVideo && visibleVideo !== this.currentVideo) {
      console.log('Found new video:', visibleVideo);
      this.detachFromVideo();
      this.attachToVideo(visibleVideo);
    }
  }
  
  attachToVideo(video) {
    this.currentVideo = video;
    this.lastProcessedVideo = video;
    this.lastVideoTime = 0;
    this.videoHasPlayed = false;
    
    // Listen for ended event (most reliable)
    this.videoEndListener = () => {
      console.log('Video ended event fired');
      this.handleVideoEnd();
    };
    
    video.addEventListener('ended', this.videoEndListener);
    
    // Fallback: monitor time updates (handles looping videos)
    this.timeUpdateListener = () => {
      const { currentTime, duration } = video;
      
      // Mark that video has actually played
      if (currentTime > 1) {
        this.videoHasPlayed = true;
      }
      
      // Detect loop: current time jumped back to beginning
      if (this.videoHasPlayed && this.lastVideoTime > 2 && currentTime < 1) {
        console.log('Video loop detected (played and restarted)');
        this.handleVideoEnd();
        this.videoHasPlayed = false; // Reset for next loop
      }
      
      // Also detect near end (within 0.5 seconds)
      if (duration && currentTime >= duration - 0.5 && !this.scrollTimeout && this.videoHasPlayed) {
        console.log('Video near end detected via timeupdate');
        this.handleVideoEnd();
      }
      
      this.lastVideoTime = currentTime;
    };
    
    video.addEventListener('timeupdate', this.timeUpdateListener);
    
    console.log('Attached to video, duration:', video.duration);
    this.updateHUD();
  }
  
  detachFromVideo() {
    if (this.currentVideo) {
      if (this.videoEndListener) {
        this.currentVideo.removeEventListener('ended', this.videoEndListener);
      }
      if (this.timeUpdateListener) {
        this.currentVideo.removeEventListener('timeupdate', this.timeUpdateListener);
      }
      this.currentVideo = null;
    }
  }
  
  async handleVideoEnd() {
    console.log('Video ended, handling...');
    
    // Check if enabled and not paused
    if (!this.settings.enabled || !this.settings.autoScroll || this.isPaused) {
      console.log('Auto-scroll disabled or paused');
      return;
    }
    
    // Check rate limits
    const rateLimitResponse = await chrome.runtime.sendMessage({ type: 'CHECK_RATE_LIMIT' });
    if (!rateLimitResponse.allowed) {
      console.log('Rate limit reached');
      this.showNotification('Rate limit reached. Auto-scroll paused.');
      return;
    }
    
    // Clear any existing timeout
    this.clearScrollTimeout();
    
    // Calculate next scroll time
    const delay = this.settings.delay * 1000;
    this.nextScrollTime = Date.now() + delay;
    this.updateHUD();
    
    // Schedule scroll
    this.scrollTimeout = setTimeout(() => {
      this.scrollToNextReel();
    }, delay);
    
    console.log(`Scheduled scroll in ${this.settings.delay} seconds`);
  }
  
  async scrollToNextReel() {
    if (this.isScrolling) {
      console.log('Already scrolling, skipping');
      return;
    }
    
    this.isScrolling = true;
    console.log('Scrolling to next reel...');
    
    try {
      // Find the next reel
      const nextReel = this.findNextReel();
      
      if (!nextReel) {
        console.log('No next reel found');
        this.isScrolling = false;
        return;
      }
      
      // Scroll to next reel
      await this.smoothScrollTo(nextReel);
      
      // Increment counter
      await chrome.runtime.sendMessage({ type: 'INCREMENT_SCROLL' });
      
      // Update session data
      const response = await chrome.runtime.sendMessage({ type: 'GET_SESSION_DATA' });
      this.sessionData = response.sessionData;
      
      this.nextScrollTime = null;
      this.updateHUD();
      
      console.log('Scrolled successfully');
    } catch (error) {
      console.error('Error scrolling:', error);
    } finally {
      this.isScrolling = false;
    }
  }
  
  findNextReel() {
    // Instagram reels use various structures, try multiple approaches
    
    // Approach 1: Find video elements and get their parent containers
    const videos = Array.from(document.querySelectorAll('video'));
    if (videos.length > 1) {
      // Find parent containers (usually several levels up)
      const containers = videos.map(v => {
        let parent = v;
        // Go up 5-10 levels to find the reel container
        for (let i = 0; i < 8; i++) {
          if (parent.parentElement) parent = parent.parentElement;
        }
        return parent;
      }).filter((v, i, arr) => arr.indexOf(v) === i); // Remove duplicates
      
      const next = this.findNextInList(containers);
      if (next) {
        console.log('Found next reel via video containers');
        return next;
      }
    }
    
    // Approach 2: Try article elements
    const articles = Array.from(document.querySelectorAll('article'));
    if (articles.length > 0) {
      const next = this.findNextInList(articles);
      if (next) {
        console.log('Found next reel via articles');
        return next;
      }
    }
    
    // Approach 3: Use viewport-based scrolling (most reliable fallback)
    console.log('Using viewport scroll fallback');
    return 'SCROLL_DOWN'; // Special marker for viewport scroll
  }
  
  findNextInList(elements) {
    // Find currently visible element
    let currentIndex = -1;
    
    for (let i = 0; i < elements.length; i++) {
      const rect = elements[i].getBoundingClientRect();
      const isVisible = rect.top < window.innerHeight / 2 && rect.bottom > window.innerHeight / 2;
      
      if (isVisible) {
        currentIndex = i;
        break;
      }
    }
    
    // Return next element
    if (currentIndex >= 0 && currentIndex < elements.length - 1) {
      return elements[currentIndex + 1];
    }
    
    return null;
  }
  
  async smoothScrollTo(element) {
    const scrollSpeed = this.settings.scrollSpeed || 'normal';
    const behaviors = {
      fast: 'auto',
      normal: 'smooth',
      slow: 'smooth'
    };
    
    const behavior = behaviors[scrollSpeed] || 'smooth';
    
    // Handle viewport-based scrolling
    if (element === 'SCROLL_DOWN') {
      console.log('Scrolling down by viewport height');
      window.scrollBy({
        top: window.innerHeight,
        behavior: behavior
      });
      return new Promise(resolve => setTimeout(resolve, 500));
    }
    
    // Scroll element into view
    element.scrollIntoView({
      behavior: behavior,
      block: 'center',
      inline: 'nearest'
    });
    
    // For slow scroll, we do it in steps
    if (scrollSpeed === 'slow') {
      const targetY = element.getBoundingClientRect().top + window.scrollY - window.innerHeight / 2;
      const startY = window.scrollY;
      const distance = targetY - startY;
      const duration = 1500; // 1.5 seconds for slow
      const startTime = Date.now();
      
      return new Promise((resolve) => {
        const scroll = () => {
          const elapsed = Date.now() - startTime;
          const progress = Math.min(elapsed / duration, 1);
          
          // Easing function
          const easeProgress = progress < 0.5
            ? 2 * progress * progress
            : -1 + (4 - 2 * progress) * progress;
          
          window.scrollTo(0, startY + distance * easeProgress);
          
          if (progress < 1) {
            requestAnimationFrame(scroll);
          } else {
            resolve();
          }
        };
        
        scroll();
      });
    }
    
    // Wait for scroll to complete
    return new Promise(resolve => setTimeout(resolve, 500));
  }
  
  clearScrollTimeout() {
    if (this.scrollTimeout) {
      clearTimeout(this.scrollTimeout);
      this.scrollTimeout = null;
      this.nextScrollTime = null;
    }
  }
  
  createHUD() {
    // Remove existing HUD if any
    if (this.hudElement) {
      this.hudElement.remove();
    }
    
    // Initialize watch time tracking
    this.watchStartTime = Date.now();
    this.totalWatchTime = 0;
    
    // Create toggle button (always visible)
    this.toggleButton = document.createElement('div');
    this.toggleButton.id = 'irs-toggle-btn';
    this.toggleButton.innerHTML = `
      <div class="irs-toggle-icon">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M8 5v14l11-7L8 5z" fill="currentColor"/>
        </svg>
      </div>
    `;
    this.toggleButton.title = 'Open Reels Scroller';
    document.body.appendChild(this.toggleButton);
    
    // Create sidebar
    this.hudElement = document.createElement('div');
    this.hudElement.id = 'insta-reels-scroller-sidebar';
    this.hudElement.className = 'irs-sidebar-hidden';
    this.hudElement.innerHTML = `
      <div class="irs-sidebar-overlay"></div>
      <div class="irs-sidebar-panel">
        <!-- Header -->
        <div class="irs-sidebar-header">
          <div class="irs-header-title">
            <div class="irs-logo">
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                <circle cx="16" cy="16" r="14" stroke="url(#gradient1)" stroke-width="2"/>
                <path d="M12 10l8 6-8 6V10z" fill="url(#gradient1)"/>
                <defs>
                  <linearGradient id="gradient1" x1="0" y1="0" x2="32" y2="32">
                    <stop offset="0%" stop-color="#667eea"/>
                    <stop offset="100%" stop-color="#764ba2"/>
                  </linearGradient>
                </defs>
              </svg>
            </div>
            <div>
              <h2>Reels Scroller</h2>
              <p>Smart Auto-Scroll</p>
            </div>
          </div>
          <button class="irs-close-btn" title="Close">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </button>
        </div>
        
        <!-- Status Card -->
        <div class="irs-status-card">
          <div class="irs-status-header">
            <span class="irs-status-indicator"></span>
            <span class="irs-status-text">OFF</span>
          </div>
          <div class="irs-status-subtitle">Extension Status</div>
        </div>
        
        <!-- Stats Grid -->
        <div class="irs-stats-grid">
          <div class="irs-stat-card">
            <div class="irs-stat-icon">🎬</div>
            <div class="irs-stat-value irs-count">0</div>
            <div class="irs-stat-label">Reels Scrolled</div>
          </div>
          <div class="irs-stat-card">
            <div class="irs-stat-icon">⏱️</div>
            <div class="irs-stat-value irs-watch-time-value">0:00</div>
            <div class="irs-stat-label">Watch Time</div>
          </div>
          <div class="irs-stat-card">
            <div class="irs-stat-icon">⏭️</div>
            <div class="irs-stat-value irs-next">--</div>
            <div class="irs-stat-label">Next Scroll</div>
          </div>
        </div>
        
        <!-- Progress Section -->
        <div class="irs-progress-section">
          <div class="irs-progress-header">
            <span>Next Scroll Progress</span>
            <span class="irs-progress-percent">0%</span>
          </div>
          <div class="irs-progress-bar">
            <div class="irs-progress-fill"></div>
          </div>
        </div>
        
        <!-- Master Toggle -->
        <div class="irs-toggle-section">
          <div class="irs-toggle-label">
            <span class="irs-toggle-title">Auto-Scroll</span>
            <span class="irs-toggle-subtitle">Automatically scroll to next reel</span>
          </div>
          <div class="irs-toggle-switch">
            <div class="irs-toggle-knob"></div>
          </div>
        </div>
        
        <!-- Control Buttons -->
        <div class="irs-action-buttons">
          <button class="irs-btn irs-pause-btn" title="Pause/Resume">
            <span class="irs-btn-icon">⏸️</span>
            <span class="irs-btn-text">Pause</span>
          </button>
          <button class="irs-btn irs-skip-btn" title="Skip to Next">
            <span class="irs-btn-icon">⏭️</span>
            <span class="irs-btn-text">Skip</span>
          </button>
        </div>
        
        <!-- Footer -->
        <div class="irs-sidebar-footer">
          <div class="irs-footer-info">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
              <path d="M8 0a8 8 0 100 16A8 8 0 008 0zm.5 4.5a.5.5 0 11-1 0 .5.5 0 011 0zM7 6h2v6H7V6z"/>
            </svg>
            <span>Press <kbd>Space</kbd> to pause/resume</span>
          </div>
        </div>
      </div>
    `;
    
    document.body.appendChild(this.hudElement);
    
    // Setup event listeners
    this.setupHUDEventListeners();
    
    // Start watch time updater
    this.startWatchTimeUpdater();
    
    this.updateHUD();
  }
  
  setupHUDEventListeners() {
    // Toggle button to open/close sidebar
    if (this.toggleButton) {
      this.toggleButton.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        this.toggleSidebar();
      });
    }
    
    // Close button
    const closeBtn = this.hudElement.querySelector('.irs-close-btn');
    if (closeBtn) {
      closeBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        this.toggleSidebar();
      });
    }
    
    // Overlay click to close
    const overlay = this.hudElement.querySelector('.irs-sidebar-overlay');
    if (overlay) {
      overlay.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        this.toggleSidebar();
      });
    }
    
    // Master toggle switch
    const toggleSwitch = this.hudElement.querySelector('.irs-toggle-switch');
    if (toggleSwitch) {
      toggleSwitch.addEventListener('click', async (e) => {
        e.preventDefault();
        e.stopPropagation();
        console.log('Toggle switch clicked');
        this.settings.autoScroll = !this.settings.autoScroll;
        toggleSwitch.classList.toggle('active', this.settings.autoScroll);
        await this.saveSettings();
        this.updateHUD();
        this.showNotification(this.settings.autoScroll ? 'Auto-scroll enabled' : 'Auto-scroll disabled');
      });
    }
    
    // Pause button
    const pauseBtn = this.hudElement.querySelector('.irs-pause-btn');
    if (pauseBtn) {
      pauseBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        console.log('Pause button clicked');
        this.togglePause();
        this.updateHUD(); // Update will handle button text change
      });
    }
    
    // Skip button
    const skipBtn = this.hudElement.querySelector('.irs-skip-btn');
    if (skipBtn) {
      skipBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        console.log('Skip button clicked');
        this.clearScrollTimeout();
        this.scrollToNextReel();
      });
    }
    
    console.log('Sidebar event listeners setup complete');
  }
  
  toggleSidebar() {
    const isHidden = this.hudElement.classList.contains('irs-sidebar-hidden');
    
    if (isHidden) {
      // Open sidebar
      this.hudElement.classList.remove('irs-sidebar-hidden');
      this.hudElement.classList.add('irs-sidebar-visible');
      this.toggleButton.classList.add('irs-toggle-btn-hidden');
      console.log('Sidebar opened');
    } else {
      // Close sidebar
      this.hudElement.classList.remove('irs-sidebar-visible');
      this.hudElement.classList.add('irs-sidebar-hidden');
      this.toggleButton.classList.remove('irs-toggle-btn-hidden');
      console.log('Sidebar closed');
    }
  }
  
  async saveSettings() {
    try {
      await chrome.runtime.sendMessage({
        type: 'UPDATE_SETTINGS',
        settings: this.settings
      });
    } catch (error) {
      console.error('Error saving settings:', error);
    }
  }
  
  startWatchTimeUpdater() {
    // Update watch time every second
    setInterval(() => {
      if (!this.hudElement) return;
      
      const elapsed = Math.floor((Date.now() - this.watchStartTime) / 1000);
      const minutes = Math.floor(elapsed / 60);
      const seconds = elapsed % 60;
      const timeStr = `${minutes}:${seconds.toString().padStart(2, '0')}`;
      
      const watchTimeEl = this.hudElement.querySelector('.irs-watch-time-value');
      if (watchTimeEl) {
        watchTimeEl.textContent = timeStr;
      }
    }, 1000);
  }
  
  updateHUD() {
    if (!this.hudElement) return;
    
    const statusIndicator = this.hudElement.querySelector('.irs-status-indicator');
    const statusText = this.hudElement.querySelector('.irs-status-text');
    const countElement = this.hudElement.querySelector('.irs-count');
    const nextElement = this.hudElement.querySelector('.irs-next');
    const progressFill = this.hudElement.querySelector('.irs-progress-fill');
    const progressPercent = this.hudElement.querySelector('.irs-progress-percent');
    const toggleSwitch = this.hudElement.querySelector('.irs-toggle-switch');
    
    // Update status
    if (this.settings.enabled && this.settings.autoScroll && !this.isPaused) {
      statusIndicator.className = 'irs-status-indicator active';
      statusText.textContent = 'ACTIVE';
    } else if (this.isPaused) {
      statusIndicator.className = 'irs-status-indicator paused';
      statusText.textContent = 'PAUSED';
    } else {
      statusIndicator.className = 'irs-status-indicator';
      statusText.textContent = 'DISABLED';
    }
    
    // Update toggle switch state
    if (toggleSwitch) {
      toggleSwitch.classList.toggle('active', this.settings.autoScroll);
    }
    
    // Update count
    if (this.sessionData && countElement) {
      countElement.textContent = this.sessionData.scrollCount;
    }
    
    // Update next scroll time and progress bar
    if (this.nextScrollTime) {
      const remaining = Math.ceil((this.nextScrollTime - Date.now()) / 1000);
      
      if (nextElement) {
        nextElement.textContent = remaining > 0 ? `${remaining}s` : 'Now!';
      }
      
      // Update progress bar and percentage
      if (progressFill && this.settings.delay > 0) {
        const elapsed = this.settings.delay - remaining;
        const progress = (elapsed / this.settings.delay) * 100;
        const clampedProgress = Math.max(0, Math.min(100, progress));
        
        progressFill.style.width = `${clampedProgress}%`;
        
        if (progressPercent) {
          progressPercent.textContent = `${Math.round(clampedProgress)}%`;
        }
      }
      
      // Update every second
      setTimeout(() => this.updateHUD(), 1000);
    } else {
      if (nextElement) {
        nextElement.textContent = '--';
      }
      if (progressFill) {
        progressFill.style.width = '0%';
      }
      if (progressPercent) {
        progressPercent.textContent = '0%';
      }
    }
    
    // Update pause button text
    const pauseBtn = this.hudElement.querySelector('.irs-pause-btn');
    if (pauseBtn) {
      const icon = pauseBtn.querySelector('.irs-btn-icon');
      const text = pauseBtn.querySelector('.irs-btn-text');
      if (icon && text) {
        if (this.isPaused) {
          icon.textContent = '▶️';
          text.textContent = 'Resume';
          pauseBtn.classList.add('active');
        } else {
          icon.textContent = '⏸️';
          text.textContent = 'Pause';
          pauseBtn.classList.remove('active');
        }
      }
    }
  }
  
  handleKeyboard(event) {
    // Space to pause/resume (only if not typing in input)
    if (event.code === 'Space' && !this.isTyping()) {
      event.preventDefault();
      this.togglePause();
    }
  }
  
  isTyping() {
    const activeElement = document.activeElement;
    return activeElement && (
      activeElement.tagName === 'INPUT' ||
      activeElement.tagName === 'TEXTAREA' ||
      activeElement.isContentEditable
    );
  }
  
  togglePause() {
    this.isPaused = !this.isPaused;
    console.log('Pause toggled:', this.isPaused);
    
    if (this.isPaused) {
      this.clearScrollTimeout();
    }
    
    this.updateHUD();
    this.showNotification(this.isPaused ? 'Auto-scroll paused' : 'Auto-scroll resumed');
  }
  
  showNotification(message) {
    // Create a temporary notification
    const notification = document.createElement('div');
    notification.className = 'irs-notification';
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
      notification.classList.add('show');
    }, 10);
    
    setTimeout(() => {
      notification.classList.remove('show');
      setTimeout(() => notification.remove(), 300);
    }, 2000);
  }
  
  // Handle messages from background script
  handleMessage(message) {
    console.log('Content script received message:', message);
    
    switch (message.type) {
      case 'SETTINGS_UPDATED':
        this.settings = message.settings;
        this.updateHUD();
        break;
        
      case 'SKIP_NOW':
        this.clearScrollTimeout();
        this.scrollToNextReel();
        break;
        
      case 'TOGGLE_PAUSE':
        this.togglePause();
        break;
    }
  }
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    window.instaReelsScroller = new InstaReelsScroller();
  });
} else {
  window.instaReelsScroller = new InstaReelsScroller();
}

// Listen for messages from background script
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (window.instaReelsScroller) {
    window.instaReelsScroller.handleMessage(message);
  }
  sendResponse({ success: true });
  return true;
});

console.log('Insta Reels Scroller content script loaded');

