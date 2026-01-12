import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';
import './App.css';

// Create root element
const root = ReactDOM.createRoot(document.getElementById('root'));

// Render the app
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// Optional: Hot Module Replacement for development
if (import.meta.hot) {
  import.meta.hot.accept();
}

// Optional: Error boundary for production
if (process.env.NODE_ENV === 'production') {
  // Global error handler
  window.addEventListener('error', (event) => {
    console.error('Global error:', event.error);
    // You could send this to an error reporting service
  });

  // Unhandled promise rejection handler
  window.addEventListener('unhandledrejection', (event) => {
    console.error('Unhandled promise rejection:', event.reason);
    // You could send this to an error reporting service
  });
}

// Optional: Service Worker for PWA capabilities
if ('serviceWorker' in navigator && process.env.NODE_ENV === 'production') {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js')
      .then((registration) => {
        console.log('SW registered: ', registration);
      })
      .catch((registrationError) => {
        console.log('SW registration failed: ', registrationError);
      });
  });
}

// Optional: Performance monitoring
if (process.env.NODE_ENV === 'development') {
  // Log render performance in development
  const observer = new PerformanceObserver((list) => {
    for (const entry of list.getEntries()) {
      if (entry.entryType === 'measure') {
        console.log(`${entry.name}: ${entry.duration}ms`);
      }
    }
  });
  
  observer.observe({ entryTypes: ['measure'] });
}

// Optional: Initialize analytics
if (process.env.NODE_ENV === 'production' && typeof gtag !== 'undefined') {
  // Google Analytics or other analytics initialization
  gtag('config', 'GA_MEASUREMENT_ID');
}

// Optional: Set up global app configuration
window.ATHLEX_CONFIG = {
  API_BASE_URL: process.env.NODE_ENV === 'production' 
    ? 'https://api.athlex.com' 
    : 'http://localhost:3001',
  VERSION: '1.0.0',
  ENVIRONMENT: process.env.NODE_ENV,
  DEBUG: process.env.NODE_ENV === 'development'
};

// Optional: Initialize theme
const initTheme = () => {
  const savedTheme = localStorage.getItem('athlex-theme');
  if (savedTheme) {
    document.documentElement.setAttribute('data-theme', savedTheme);
  } else {
    // Default theme
    document.documentElement.setAttribute('data-theme', 'dark');
  }
};

// Initialize theme on app load
initTheme();

// Optional: Initialize user preferences
const initUserPreferences = () => {
  const preferences = localStorage.getItem('athlex-preferences');
  if (!preferences) {
    // Set default preferences
    const defaultPreferences = {
      soundEnabled: true,
      animationsEnabled: true,
      notificationsEnabled: true,
      autoSaveProgress: true,
      difficulty: 'medium'
    };
    localStorage.setItem('athlex-preferences', JSON.stringify(defaultPreferences));
  }
};

// Initialize user preferences
initUserPreferences();

// Optional: Check for browser compatibility
const checkBrowserCompatibility = () => {
  const requiredFeatures = [
    'Promise',
    'Map',
    'Set',
    'localStorage',
    'sessionStorage',
    'fetch',
    'requestAnimationFrame'
  ];

  const missingFeatures = requiredFeatures.filter(feature => !(feature in window));

  if (missingFeatures.length > 0) {
    console.warn('Browser is missing some required features:', missingFeatures);
    
    // You could show a compatibility warning here
    const compatibilityWarning = document.createElement('div');
    compatibilityWarning.innerHTML = `
      <div style="
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        background: #ff6b6b;
        color: white;
        padding: 1rem;
        text-align: center;
        z-index: 9999;
      ">
        <strong>Browser Compatibility Warning:</strong> 
        Your browser may not support all features. 
        Please update to the latest version of Chrome, Firefox, Safari, or Edge.
      </div>
    `;
    document.body.appendChild(compatibilityWarning);
  }
};

// Check browser compatibility
checkBrowserCompatibility();

// Optional: Initialize performance monitoring
const initPerformanceMonitoring = () => {
  // Track page load time
  window.addEventListener('load', () => {
    const loadTime = performance.now();
    console.log(`Page load time: ${loadTime.toFixed(2)}ms`);
    
    // You could send this to analytics
    if (typeof gtag !== 'undefined') {
      gtag('event', 'page_load_time', {
        value: Math.round(loadTime),
        event_category: 'performance'
      });
    }
  });

  // Track first contentful paint
  if ('PerformanceObserver' in window) {
    const observer = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        if (entry.name === 'first-contentful-paint') {
          console.log(`First Contentful Paint: ${entry.startTime.toFixed(2)}ms`);
        }
      }
    });
    observer.observe({ entryTypes: ['paint'] });
  }
};

// Initialize performance monitoring
initPerformanceMonitoring();

// Optional: Setup keyboard shortcuts
const setupKeyboardShortcuts = () => {
  document.addEventListener('keydown', (event) => {
    // Ctrl/Cmd + K for quick search (if implemented)
    if ((event.ctrlKey || event.metaKey) && event.key === 'k') {
      event.preventDefault();
      console.log('Quick search shortcut triggered');
      // Implement quick search functionality
    }
    
    // Escape to close modals
    if (event.key === 'Escape') {
      console.log('Escape key pressed - close modals');
      // Implement modal closing logic
    }
    
    // Ctrl/Cmd + / for help
    if ((event.ctrlKey || event.metaKey) && event.key === '/') {
      event.preventDefault();
      console.log('Help shortcut triggered');
      // Implement help modal
    }
  });
};

// Setup keyboard shortcuts
setupKeyboardShortcuts();

// Optional: Initialize error tracking
const initErrorTracking = () => {
  // Track JavaScript errors
  window.addEventListener('error', (event) => {
    const errorData = {
      message: event.message,
      filename: event.filename,
      lineno: event.lineno,
      colno: event.colno,
      stack: event.error?.stack,
      timestamp: new Date().toISOString(),
      userAgent: navigator.userAgent,
      url: window.location.href
    };
    
    console.error('JavaScript Error:', errorData);
    
    // Send to error tracking service
    if (window.ATHLEX_CONFIG.ENVIRONMENT === 'production') {
      // Example: send to Sentry, LogRocket, etc.
      // Sentry.captureException(errorData);
    }
  });

  // Track promise rejections
  window.addEventListener('unhandledrejection', (event) => {
    const rejectionData = {
      reason: event.reason,
      timestamp: new Date().toISOString(),
      userAgent: navigator.userAgent,
      url: window.location.href
    };
    
    console.error('Unhandled Promise Rejection:', rejectionData);
    
    // Send to error tracking service
    if (window.ATHLEX_CONFIG.ENVIRONMENT === 'production') {
      // Example: send to Sentry, LogRocket, etc.
      // Sentry.captureException(rejectionData);
    }
  });
};

// Initialize error tracking
initErrorTracking();

// Optional: Setup offline detection
const setupOfflineDetection = () => {
  const updateOnlineStatus = () => {
    const isOnline = navigator.onLine;
    console.log(`Network status: ${isOnline ? 'online' : 'offline'}`);
    
    // Update UI or show notification
    if (!isOnline) {
      // Show offline notification
      const offlineNotification = document.createElement('div');
      offlineNotification.id = 'offline-notification';
      offlineNotification.innerHTML = `
        <div style="
          position: fixed;
          bottom: 20px;
          left: 50%;
          transform: translateX(-50%);
          background: #ff6b6b;
          color: white;
          padding: 1rem 2rem;
          border-radius: 8px;
          z-index: 9999;
          box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        ">
          You're offline. Some features may not be available.
        </div>
      `;
      document.body.appendChild(offlineNotification);
    } else {
      // Remove offline notification
      const existingNotification = document.getElementById('offline-notification');
      if (existingNotification) {
        existingNotification.remove();
      }
    }
  };

  window.addEventListener('online', updateOnlineStatus);
  window.addEventListener('offline', updateOnlineStatus);
  
  // Initial check
  updateOnlineStatus();
};

// Setup offline detection
setupOfflineDetection();

// Optional: Initialize analytics events
const initAnalyticsEvents = () => {
  // Track page views
  const trackPageView = (path) => {
    if (typeof gtag !== 'undefined') {
      gtag('config', 'GA_MEASUREMENT_ID', {
        page_path: path
      });
    }
  };

  // Track user interactions
  const trackEvent = (action, category = 'user', label = null, value = null) => {
    if (typeof gtag !== 'undefined') {
      gtag('event', action, {
        event_category: category,
        event_label: label,
        value: value
      });
    }
  };

  // Make tracking functions globally available
  window.ATHLEX_ANALYTICS = {
    trackPageView,
    trackEvent
  };
};

// Initialize analytics events
initAnalyticsEvents();

console.log('🚀 ATHLEX App initialized successfully!');
console.log(`Environment: ${window.ATHLEX_CONFIG.ENVIRONMENT}`);
console.log(`Version: ${window.ATHLEX_CONFIG.VERSION}`);

