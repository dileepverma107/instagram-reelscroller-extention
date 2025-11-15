/**
 * Insta Reels Scroller - Service Worker (Background Script)
 * Handles messaging, state management, and keyboard commands
 */

// Default settings
const DEFAULT_SETTINGS = {
  enabled: true,
  autoScroll: true,
  delay: 2, // seconds
  scrollSpeed: 'normal', // fast, normal, slow
  maxScrollsPerHour: 100,
  maxScrollsPerSession: 500,
  showHUD: true,
  whitelist: [],
  blacklist: [],
  disableOnPrivateProfiles: false,
  maxCommentsFilter: 0, // 0 = disabled
  analyticsEnabled: false
};

// Session state
let sessionData = {
  scrollCount: 0,
  startTime: Date.now(),
  hourlyScrolls: []
};

// Initialize extension on install
chrome.runtime.onInstalled.addListener(async () => {
  console.log('Insta Reels Scroller installed');
  
  // Set default settings if not exists
  const stored = await chrome.storage.local.get('settings');
  if (!stored.settings) {
    await chrome.storage.local.set({ settings: DEFAULT_SETTINGS });
  }
  
  // Initialize session data
  await chrome.storage.local.set({ sessionData });
});

// Handle keyboard commands
chrome.commands.onCommand.addListener(async (command) => {
  console.log('Command received:', command);
  
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  
  if (!tab || !tab.url?.includes('instagram.com')) {
    return;
  }
  
  switch (command) {
    case 'toggle-master':
      await toggleMasterSwitch(tab.id);
      break;
    case 'skip-to-next':
      await skipToNext(tab.id);
      break;
    case 'pause-resume':
      await pauseResume(tab.id);
      break;
  }
});

// Handle messages from content script and popup
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  console.log('Message received:', message);
  
  (async () => {
    try {
      switch (message.type) {
        case 'GET_SETTINGS':
          const settings = await getSettings();
          sendResponse({ success: true, settings });
          break;
          
        case 'UPDATE_SETTINGS':
          await chrome.storage.local.set({ settings: message.settings });
          // Notify all Instagram tabs about settings change
          await notifyAllTabs({ type: 'SETTINGS_UPDATED', settings: message.settings });
          sendResponse({ success: true });
          break;
          
        case 'GET_SESSION_DATA':
          const session = await getSessionData();
          sendResponse({ success: true, sessionData: session });
          break;
          
        case 'RESET_SESSION':
          sessionData = {
            scrollCount: 0,
            startTime: Date.now(),
            hourlyScrolls: []
          };
          await chrome.storage.local.set({ sessionData });
          sendResponse({ success: true, sessionData });
          break;
          
        case 'INCREMENT_SCROLL':
          await incrementScrollCount();
          sendResponse({ success: true });
          break;
          
        case 'CHECK_RATE_LIMIT':
          const allowed = await checkRateLimit();
          sendResponse({ success: true, allowed });
          break;
          
        default:
          sendResponse({ success: false, error: 'Unknown message type' });
      }
    } catch (error) {
      console.error('Error handling message:', error);
      sendResponse({ success: false, error: error.message });
    }
  })();
  
  return true; // Keep channel open for async response
});

// Helper functions
async function getSettings() {
  const stored = await chrome.storage.local.get('settings');
  return stored.settings || DEFAULT_SETTINGS;
}

async function getSessionData() {
  const stored = await chrome.storage.local.get('sessionData');
  return stored.sessionData || sessionData;
}

async function incrementScrollCount() {
  const session = await getSessionData();
  session.scrollCount++;
  session.hourlyScrolls.push(Date.now());
  
  // Clean up old hourly scrolls (older than 1 hour)
  const oneHourAgo = Date.now() - (60 * 60 * 1000);
  session.hourlyScrolls = session.hourlyScrolls.filter(time => time > oneHourAgo);
  
  sessionData = session;
  await chrome.storage.local.set({ sessionData: session });
}

async function checkRateLimit() {
  const settings = await getSettings();
  const session = await getSessionData();
  
  // Check session limit
  if (session.scrollCount >= settings.maxScrollsPerSession) {
    return false;
  }
  
  // Check hourly limit
  const oneHourAgo = Date.now() - (60 * 60 * 1000);
  const recentScrolls = session.hourlyScrolls.filter(time => time > oneHourAgo);
  
  if (recentScrolls.length >= settings.maxScrollsPerHour) {
    return false;
  }
  
  return true;
}

async function toggleMasterSwitch(tabId) {
  const settings = await getSettings();
  settings.enabled = !settings.enabled;
  await chrome.storage.local.set({ settings });
  
  // Notify the tab
  await chrome.tabs.sendMessage(tabId, {
    type: 'SETTINGS_UPDATED',
    settings
  });
}

async function skipToNext(tabId) {
  await chrome.tabs.sendMessage(tabId, {
    type: 'SKIP_NOW'
  });
}

async function pauseResume(tabId) {
  await chrome.tabs.sendMessage(tabId, {
    type: 'TOGGLE_PAUSE'
  });
}

async function notifyAllTabs(message) {
  const tabs = await chrome.tabs.query({ url: 'https://www.instagram.com/*' });
  
  for (const tab of tabs) {
    try {
      await chrome.tabs.sendMessage(tab.id, message);
    } catch (error) {
      console.log('Could not send message to tab:', tab.id);
    }
  }
}

// Clean up old hourly scrolls periodically
setInterval(async () => {
  const session = await getSessionData();
  const oneHourAgo = Date.now() - (60 * 60 * 1000);
  session.hourlyScrolls = session.hourlyScrolls.filter(time => time > oneHourAgo);
  await chrome.storage.local.set({ sessionData: session });
}, 5 * 60 * 1000); // Every 5 minutes

console.log('Insta Reels Scroller service worker loaded');

