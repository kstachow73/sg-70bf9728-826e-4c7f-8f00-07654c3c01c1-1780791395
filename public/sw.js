
const CACHE_NAME = 'ahycc-v2';
const STATIC_CACHE = 'ahycc-static-v2';
const DYNAMIC_CACHE = 'ahycc-dynamic-v2';
const FONT_CACHE = 'ahycc-fonts-v1';
const IMAGE_CACHE = 'ahycc-images-v1';

// Assets to cache immediately
const STATIC_ASSETS = [
  '/',
  '/about',
  '/services',
  '/contact',
  '/manifest.json',
  '/portrait-bottom-right-maspdqw7.png',
  '/fonts/inter-regular.woff2',
  '/fonts/inter-medium.woff2',
  '/fonts/inter-semibold.woff2',
  '/fonts/inter-bold.woff2'
];

// Critical resources for offline functionality
const CRITICAL_RESOURCES = [
  '/offline.html',
  '/images/offline-placeholder.svg'
];

// Install event - cache static assets
self.addEventListener('install', (event) => {
  event.waitUntil(
    Promise.all([
      // Cache static assets
      caches.open(STATIC_CACHE).then((cache) => {
        console.log('Caching static assets');
        return cache.addAll(STATIC_ASSETS);
      }),
      // Cache fonts separately for better management
      caches.open(FONT_CACHE).then((cache) => {
        console.log('Caching fonts');
        return cache.addAll([
          '/fonts/inter-regular.woff2',
          '/fonts/inter-medium.woff2',
          '/fonts/inter-semibold.woff2',
          '/fonts/inter-bold.woff2'
        ]);
      }),
      // Cache critical offline resources
      caches.open(DYNAMIC_CACHE).then((cache) => {
        console.log('Caching critical resources');
        return cache.addAll(CRITICAL_RESOURCES);
      })
    ]).then(() => {
      return self.skipWaiting();
    })
  );
});

// Activate event - clean up old caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((cacheNames) => {
        return Promise.all(
          cacheNames.map((cacheName) => {
            if (cacheName !== STATIC_CACHE && 
                cacheName !== DYNAMIC_CACHE && 
                cacheName !== FONT_CACHE && 
                cacheName !== IMAGE_CACHE) {
              console.log('Deleting old cache:', cacheName);
              return caches.delete(cacheName);
            }
          })
        );
      })
      .then(() => {
        return self.clients.claim();
      })
  );
});

// Fetch event - advanced caching strategy
self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // Skip non-GET requests
  if (request.method !== 'GET') return;

  // Skip external requests (except for specific allowed domains)
  if (url.origin !== location.origin && !isAllowedExternalDomain(url.origin)) return;

  event.respondWith(handleFetchRequest(request, url));
});

// Advanced fetch handling with different strategies
async function handleFetchRequest(request, url) {
  // Font files - Cache first strategy
  if (request.url.includes('/fonts/')) {
    return handleFontRequest(request);
  }

  // Images - Cache first with fallback
  if (request.destination === 'image') {
    return handleImageRequest(request);
  }

  // API requests - Network first with cache fallback
  if (request.url.includes('/api/')) {
    return handleAPIRequest(request);
  }

  // HTML pages - Stale while revalidate
  if (request.destination === 'document') {
    return handleDocumentRequest(request);
  }

  // Static assets - Cache first
  if (isStaticAsset(request.url)) {
    return handleStaticAssetRequest(request);
  }

  // Default - Network first
  return handleDefaultRequest(request);
}

// Font request handler
async function handleFontRequest(request) {
  const cache = await caches.open(FONT_CACHE);
  const cachedResponse = await cache.match(request);
  
  if (cachedResponse) {
    return cachedResponse;
  }

  try {
    const response = await fetch(request);
    if (response.ok) {
      cache.put(request, response.clone());
    }
    return response;
  } catch (error) {
    console.log('Font fetch failed:', error);
    return new Response('Font not available', { status: 404 });
  }
}

// Image request handler
async function handleImageRequest(request) {
  const cache = await caches.open(IMAGE_CACHE);
  const cachedResponse = await cache.match(request);
  
  if (cachedResponse) {
    return cachedResponse;
  }

  try {
    const response = await fetch(request);
    if (response.ok) {
      cache.put(request, response.clone());
    }
    return response;
  } catch (error) {
    console.log('Image fetch failed:', error);
    // Return placeholder image for offline
    return cache.match('/images/offline-placeholder.svg') || 
           new Response('Image not available', { status: 404 });
  }
}

// API request handler
async function handleAPIRequest(request) {
  try {
    const response = await fetch(request);
    
    // Cache successful GET requests
    if (response.ok && request.method === 'GET') {
      const cache = await caches.open(DYNAMIC_CACHE);
      cache.put(request, response.clone());
    }
    
    return response;
  } catch (error) {
    // Try to serve from cache
    const cache = await caches.open(DYNAMIC_CACHE);
    const cachedResponse = await cache.match(request);
    
    if (cachedResponse) {
      return cachedResponse;
    }
    
    // Store failed request for background sync
    if (request.method === 'POST') {
      await storeFailedRequest(request);
    }
    
    return new Response(JSON.stringify({ error: 'Network unavailable' }), {
      status: 503,
      headers: { 'Content-Type': 'application/json' }
    });
  }
}

// Document request handler
async function handleDocumentRequest(request) {
  const cache = await caches.open(STATIC_CACHE);
  
  try {
    const response = await fetch(request);
    if (response.ok) {
      cache.put(request, response.clone());
    }
    return response;
  } catch (error) {
    // Serve from cache
    const cachedResponse = await cache.match(request);
    if (cachedResponse) {
      return cachedResponse;
    }
    
    // Serve offline page
    return cache.match('/offline.html') || 
           new Response('Page not available offline', { status: 404 });
  }
}

// Static asset request handler
async function handleStaticAssetRequest(request) {
  const cache = await caches.open(STATIC_CACHE);
  const cachedResponse = await cache.match(request);
  
  if (cachedResponse) {
    return cachedResponse;
  }

  try {
    const response = await fetch(request);
    if (response.ok) {
      cache.put(request, response.clone());
    }
    return response;
  } catch (error) {
    return new Response('Asset not available', { status: 404 });
  }
}

// Default request handler
async function handleDefaultRequest(request) {
  try {
    return await fetch(request);
  } catch (error) {
    const cache = await caches.open(DYNAMIC_CACHE);
    const cachedResponse = await cache.match(request);
    return cachedResponse || new Response('Resource not available', { status: 404 });
  }
}

// Helper functions
function isAllowedExternalDomain(origin) {
  const allowedDomains = [
    'https://ahealthieryoucounselingcenter.clientsecure.me'
  ];
  return allowedDomains.includes(origin);
}

function isStaticAsset(url) {
  return url.includes('/_next/static/') || 
         url.includes('.css') || 
         url.includes('.js') || 
         url.includes('.woff') || 
         url.includes('.woff2');
}

// Background sync for form submissions
self.addEventListener('sync', (event) => {
  if (event.tag === 'contact-form') {
    event.waitUntil(handleOfflineFormSubmissions());
  }
  if (event.tag === 'analytics-data') {
    event.waitUntil(syncAnalyticsData());
  }
});

// Store failed requests for background sync
async function storeFailedRequest(request) {
  const requestData = {
    url: request.url,
    method: request.method,
    headers: Object.fromEntries(request.headers.entries()),
    body: await request.text(),
    timestamp: Date.now()
  };
  
  const db = await openDB();
  const transaction = db.transaction(['failed_requests'], 'readwrite');
  const store = transaction.objectStore('failed_requests');
  await store.add(requestData);
}

// Handle offline form submissions
async function handleOfflineFormSubmissions() {
  const db = await openDB();
  const transaction = db.transaction(['failed_requests'], 'readonly');
  const store = transaction.objectStore('failed_requests');
  const requests = await store.getAll();
  
  for (const requestData of requests) {
    try {
      const response = await fetch(requestData.url, {
        method: requestData.method,
        headers: requestData.headers,
        body: requestData.body
      });
      
      if (response.ok) {
        // Remove successful request from storage
        const deleteTransaction = db.transaction(['failed_requests'], 'readwrite');
        const deleteStore = deleteTransaction.objectStore('failed_requests');
        await deleteStore.delete(requestData.id);
      }
    } catch (error) {
      console.log('Failed to sync request:', error);
    }
  }
}

// Sync analytics data
async function syncAnalyticsData() {
  const db = await openDB();
  const transaction = db.transaction(['analytics'], 'readonly');
  const store = transaction.objectStore('analytics');
  const analyticsData = await store.getAll();
  
  for (const data of analyticsData) {
    try {
      await fetch('/api/analytics/sync', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      
      // Remove synced data
      const deleteTransaction = db.transaction(['analytics'], 'readwrite');
      const deleteStore = deleteTransaction.objectStore('analytics');
      await deleteStore.delete(data.id);
    } catch (error) {
      console.log('Failed to sync analytics:', error);
    }
  }
}

// IndexedDB helper
async function openDB() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open('ahycc-offline', 1);
    
    request.onerror = () => reject(request.error);
    request.onsuccess = () => resolve(request.result);
    
    request.onupgradeneeded = (event) => {
      const db = event.target.result;
      
      if (!db.objectStoreNames.contains('failed_requests')) {
        const store = db.createObjectStore('failed_requests', { keyPath: 'id', autoIncrement: true });
        store.createIndex('timestamp', 'timestamp');
      }
      
      if (!db.objectStoreNames.contains('analytics')) {
        const store = db.createObjectStore('analytics', { keyPath: 'id', autoIncrement: true });
        store.createIndex('timestamp', 'timestamp');
      }
    };
  });
}

// Push notifications
self.addEventListener('push', (event) => {
  if (event.data) {
    const data = event.data.json();
    const options = {
      body: data.body,
      icon: '/icon-192x192.png',
      badge: '/badge-72x72.png',
      vibrate: [100, 50, 100],
      data: {
        dateOfArrival: Date.now(),
        primaryKey: data.primaryKey
      },
      actions: [
        {
          action: 'explore',
          title: 'View Details',
          icon: '/icon-explore.png'
        },
        {
          action: 'close',
          title: 'Close',
          icon: '/icon-close.png'
        }
      ]
    };

    event.waitUntil(
      self.registration.showNotification(data.title, options)
    );
  }
});

// Notification click handler
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  
  if (event.action === 'explore') {
    event.waitUntil(
      clients.openWindow('/')
    );
  }
});
