/**
 * Insta Reels Scroller - Options Page Script
 * Handles advanced settings and configuration
 */

// DOM Elements
const elements = {
  // General
  showHUD: document.getElementById('showHUD'),
  delayInput: document.getElementById('delayInput'),
  scrollSpeedRadios: document.querySelectorAll('input[name="scrollSpeed"]'),
  
  // Filters
  whitelist: document.getElementById('whitelist'),
  blacklist: document.getElementById('blacklist'),
  disablePrivate: document.getElementById('disablePrivate'),
  maxComments: document.getElementById('maxComments'),
  
  // Rate Limits
  maxPerHour: document.getElementById('maxPerHour'),
  maxPerSession: document.getElementById('maxPerSession'),
  currentScrolls: document.getElementById('currentScrolls'),
  currentHourly: document.getElementById('currentHourly'),
  sessionTime: document.getElementById('sessionTime'),
  
  // Privacy
  analytics: document.getElementById('analytics'),
  exportBtn: document.getElementById('exportBtn'),
  importBtn: document.getElementById('importBtn'),
  clearBtn: document.getElementById('clearBtn'),
  
  // Navigation
  navTabs: document.querySelectorAll('.nav-tab'),
  tabContents: document.querySelectorAll('.tab-content'),
  saveBtn: document.getElementById('saveBtn'),
  
  // Toast
  toast: document.getElementById('toast')
};

// Current settings
let currentSettings = null;
let currentSessionData = null;

// Initialize
async function init() {
  console.log('Initializing options page...');
  
  // Load settings
  await loadSettings();
  
  // Load session data
  await loadSessionData();
  
  // Setup event listeners
  setupEventListeners();
  
  // Update UI
  updateUI();
  
  // Setup accordion
  setupAccordion();
  
  // Refresh stats periodically
  setInterval(loadSessionData, 5000);
  
  console.log('Options page initialized');
}

// Load settings
async function loadSettings() {
  try {
    const response = await chrome.runtime.sendMessage({ type: 'GET_SETTINGS' });
    if (response.success) {
      currentSettings = response.settings;
      console.log('Settings loaded:', currentSettings);
    }
  } catch (error) {
    console.error('Error loading settings:', error);
    showToast('Error loading settings', 'error');
  }
}

// Load session data
async function loadSessionData() {
  try {
    const response = await chrome.runtime.sendMessage({ type: 'GET_SESSION_DATA' });
    if (response.success) {
      currentSessionData = response.sessionData;
      updateStats();
    }
  } catch (error) {
    console.error('Error loading session data:', error);
  }
}

// Setup event listeners
function setupEventListeners() {
  // Navigation tabs
  elements.navTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const targetTab = tab.dataset.tab;
      switchTab(targetTab);
    });
  });
  
  // Save button
  elements.saveBtn.addEventListener('click', saveSettings);
  
  // General settings
  elements.showHUD.addEventListener('change', (e) => {
    currentSettings.showHUD = e.target.checked;
  });
  
  elements.delayInput.addEventListener('change', (e) => {
    currentSettings.delay = parseFloat(e.target.value);
  });
  
  elements.scrollSpeedRadios.forEach(radio => {
    radio.addEventListener('change', (e) => {
      if (e.target.checked) {
        currentSettings.scrollSpeed = e.target.value;
      }
    });
  });
  
  // Filters
  elements.whitelist.addEventListener('change', (e) => {
    currentSettings.whitelist = e.target.value.split('\n').filter(url => url.trim());
  });
  
  elements.blacklist.addEventListener('change', (e) => {
    currentSettings.blacklist = e.target.value.split('\n').filter(url => url.trim());
  });
  
  elements.disablePrivate.addEventListener('change', (e) => {
    currentSettings.disableOnPrivateProfiles = e.target.checked;
  });
  
  elements.maxComments.addEventListener('change', (e) => {
    currentSettings.maxCommentsFilter = parseInt(e.target.value) || 0;
  });
  
  // Rate Limits
  elements.maxPerHour.addEventListener('change', (e) => {
    currentSettings.maxScrollsPerHour = parseInt(e.target.value) || 100;
  });
  
  elements.maxPerSession.addEventListener('change', (e) => {
    currentSettings.maxScrollsPerSession = parseInt(e.target.value) || 500;
  });
  
  // Privacy
  elements.analytics.addEventListener('change', (e) => {
    currentSettings.analyticsEnabled = e.target.checked;
  });
  
  // Data management
  elements.exportBtn.addEventListener('click', exportSettings);
  elements.importBtn.addEventListener('click', importSettings);
  elements.clearBtn.addEventListener('click', clearAllData);
  
  // Auto-save on input (with debounce)
  let saveTimeout;
  document.querySelectorAll('input, textarea, select').forEach(input => {
    input.addEventListener('input', () => {
      clearTimeout(saveTimeout);
      saveTimeout = setTimeout(() => {
        saveSettings(true); // Silent save
      }, 1000);
    });
  });
}

// Switch tab
function switchTab(tabName) {
  // Update nav tabs
  elements.navTabs.forEach(tab => {
    if (tab.dataset.tab === tabName) {
      tab.classList.add('active');
    } else {
      tab.classList.remove('active');
    }
  });
  
  // Update tab contents
  elements.tabContents.forEach(content => {
    if (content.id === `${tabName}-tab`) {
      content.classList.add('active');
    } else {
      content.classList.remove('active');
    }
  });
}

// Update UI with current settings
function updateUI() {
  if (!currentSettings) return;
  
  // General
  elements.showHUD.checked = currentSettings.showHUD;
  elements.delayInput.value = currentSettings.delay;
  
  elements.scrollSpeedRadios.forEach(radio => {
    radio.checked = radio.value === currentSettings.scrollSpeed;
  });
  
  // Filters
  elements.whitelist.value = currentSettings.whitelist.join('\n');
  elements.blacklist.value = currentSettings.blacklist.join('\n');
  elements.disablePrivate.checked = currentSettings.disableOnPrivateProfiles;
  elements.maxComments.value = currentSettings.maxCommentsFilter;
  
  // Rate Limits
  elements.maxPerHour.value = currentSettings.maxScrollsPerHour;
  elements.maxPerSession.value = currentSettings.maxScrollsPerSession;
  
  // Privacy
  elements.analytics.checked = currentSettings.analyticsEnabled;
}

// Update stats
function updateStats() {
  if (!currentSessionData) return;
  
  elements.currentScrolls.textContent = currentSessionData.scrollCount;
  
  // Calculate hourly count
  const oneHourAgo = Date.now() - (60 * 60 * 1000);
  const hourlyScrolls = currentSessionData.hourlyScrolls.filter(time => time > oneHourAgo);
  elements.currentHourly.textContent = hourlyScrolls.length;
  
  // Calculate session time
  const sessionMinutes = Math.floor((Date.now() - currentSessionData.startTime) / (60 * 1000));
  elements.sessionTime.textContent = sessionMinutes < 60 
    ? `${sessionMinutes}m` 
    : `${Math.floor(sessionMinutes / 60)}h ${sessionMinutes % 60}m`;
}

// Save settings
async function saveSettings(silent = false) {
  try {
    const response = await chrome.runtime.sendMessage({
      type: 'UPDATE_SETTINGS',
      settings: currentSettings
    });
    
    if (response.success) {
      if (!silent) {
        showToast('Settings saved successfully!');
        
        // Animate save button
        elements.saveBtn.style.transform = 'scale(0.95)';
        setTimeout(() => {
          elements.saveBtn.style.transform = '';
        }, 100);
      }
      console.log('Settings saved');
    }
  } catch (error) {
    console.error('Error saving settings:', error);
    showToast('Error saving settings', 'error');
  }
}

// Export settings
function exportSettings() {
  const dataStr = JSON.stringify(currentSettings, null, 2);
  const dataBlob = new Blob([dataStr], { type: 'application/json' });
  const url = URL.createObjectURL(dataBlob);
  
  const link = document.createElement('a');
  link.href = url;
  link.download = 'insta-reels-scroller-settings.json';
  link.click();
  
  URL.revokeObjectURL(url);
  showToast('Settings exported!');
}

// Import settings
function importSettings() {
  const input = document.createElement('input');
  input.type = 'file';
  input.accept = 'application/json';
  
  input.addEventListener('change', async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    
    try {
      const text = await file.text();
      const importedSettings = JSON.parse(text);
      
      // Validate settings
      if (typeof importedSettings !== 'object') {
        throw new Error('Invalid settings file');
      }
      
      // Merge with current settings
      currentSettings = { ...currentSettings, ...importedSettings };
      
      // Save and update UI
      await saveSettings();
      updateUI();
      
      showToast('Settings imported successfully!');
    } catch (error) {
      console.error('Error importing settings:', error);
      showToast('Error importing settings', 'error');
    }
  });
  
  input.click();
}

// Clear all data
async function clearAllData() {
  const confirmed = confirm(
    'This will delete all extension data including settings, session stats, and preferences. Are you sure?'
  );
  
  if (!confirmed) return;
  
  const doubleConfirmed = confirm(
    'This action cannot be undone. Continue?'
  );
  
  if (!doubleConfirmed) return;
  
  try {
    // Clear storage
    await chrome.storage.local.clear();
    
    // Reset to defaults
    await chrome.runtime.sendMessage({ type: 'RESET_SESSION' });
    
    // Reload
    showToast('All data cleared. Reloading...', 'error');
    
    setTimeout(() => {
      location.reload();
    }, 2000);
  } catch (error) {
    console.error('Error clearing data:', error);
    showToast('Error clearing data', 'error');
  }
}

// Show toast notification
function showToast(message, type = 'success') {
  elements.toast.textContent = message;
  elements.toast.className = 'toast show';
  
  if (type === 'error') {
    elements.toast.classList.add('error');
  }
  
  setTimeout(() => {
    elements.toast.classList.remove('show');
  }, 3000);
}

// Setup accordion
function setupAccordion() {
  document.querySelectorAll('.accordion-header').forEach(header => {
    header.addEventListener('click', () => {
      const item = header.parentElement;
      const isActive = item.classList.contains('active');
      
      // Close all accordions
      document.querySelectorAll('.accordion-item').forEach(i => {
        i.classList.remove('active');
      });
      
      // Open clicked accordion if it was closed
      if (!isActive) {
        item.classList.add('active');
      }
    });
  });
}

// Handle keyboard shortcuts
document.addEventListener('keydown', (e) => {
  // Ctrl/Cmd + S to save
  if ((e.ctrlKey || e.metaKey) && e.key === 's') {
    e.preventDefault();
    saveSettings();
  }
});

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

console.log('Options script loaded');

