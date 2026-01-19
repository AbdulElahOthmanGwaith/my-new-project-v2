// Service Worker للـ PWA
// إعدادات التخزين المؤقت والعمل دون اتصال

const CACHE_NAME = 'my-project-v1';
const STATIC_CACHE = 'static-v1';
const DYNAMIC_CACHE = 'dynamic-v1';
const OFFLINE_URL = '/offline.html';

// قائمة الملفات للتخزين المؤقت الثابت
const STATIC_ASSETS = [
  '/',
  '/index.html',
  '/offline.html',
  '/styles.css',
  '/script.js',
  '/manifest.json',
  '/favicon.ico'
];

// إعدادات التخزين المؤقت
const CACHE_STRATEGIES = {
  CACHE_FIRST: 'cache-first',
  NETWORK_FIRST: 'network-first',
  STALE_WHILE_REVALIDATE: 'stale-while-revalidate'
};

// التهيئة عند تثبيت Service Worker
self.addEventListener('install', event => {
  console.log('[Service Worker] جاري التثبيت...');
  
  event.waitUntil(
    caches.open(STATIC_CACHE)
      .then(cache => {
        console.log('[Service Worker] جاري تخزين الملفات الثابتة...');
        return cache.addAll(STATIC_ASSETS);
      })
      .then(() => self.skipWaiting())
      .catch(error => {
        console.error('[Service Worker] خطأ في التخزين المؤقت:', error);
      })
  );
});

// التفعيل والتنظيف
self.addEventListener('activate', event => {
  console.log('[Service Worker] جاري التفعيل...');
  
  event.waitUntil(
    caches.keys()
      .then(cacheNames => {
        return Promise.all(
          cacheNames
            .filter(cacheName => {
              return cacheName !== STATIC_CACHE && 
                     cacheName !== DYNAMIC_CACHE &&
                     cacheName !== CACHE_NAME;
            })
            .map(cacheName => {
              console.log('[Service Worker] جاري حذف cache قديم:', cacheName);
              return caches.delete(cacheName);
            })
        );
      })
      .then(() => self.clients.claim())
  );
});

// اعتراض الطلبات
self.addEventListener('fetch', event => {
  const { request } = event;
  const url = new URL(request.url);
  
  // تجاهل طلبات CDN الخارجية
  if (url.origin !== location.origin) {
    return;
  }
  
  // استراتيجية مختلفة بناءً على نوع الطلب
  if (STATIC_ASSETS.includes(url.pathname)) {
    event.respondWith(cacheFirstStrategy(request));
  } else if (request.destination === 'document') {
    event.respondWith(networkFirstStrategy(request));
  } else {
    event.respondWith(staleWhileRevalidateStrategy(request));
  }
});

// استراتيجية Cache First
async function cacheFirstStrategy(request) {
  const cachedResponse = await caches.match(request);
  
  if (cachedResponse) {
    console.log('[Service Worker] تم العثور على ملف في cache:', request.url);
    return cachedResponse;
  }
  
  try {
    const networkResponse = await fetch(request);
    
    if (networkResponse.ok) {
      const cache = await caches.open(STATIC_CACHE);
      cache.put(request, networkResponse.clone());
    }
    
    return networkResponse;
  } catch (error) {
    console.error('[Service Worker] خطأ في cache first:', error);
    return new Response('خطأ في الاتصال', { status: 503 });
  }
}

// استراتيجية Network First
async function networkFirstStrategy(request) {
  try {
    const networkResponse = await fetch(request);
    
    if (networkResponse.ok) {
      const cache = await caches.open(DYNAMIC_CACHE);
      cache.put(request, networkResponse.clone());
    }
    
    return networkResponse;
  } catch (error) {
    console.log('[Service Worker] الشبكة غير متوفرة، جاري البحث في cache...');
    const cachedResponse = await caches.match(request);
    
    if (cachedResponse) {
      return cachedResponse;
    }
    
    // عرض صفحة عدم الاتصال إذا كانت متوفرة
    const offlinePage = await caches.match(OFFLINE_URL);
    if (offlinePage) {
      return offlinePage;
    }
    
    return new Response('أنت غير متصل بالإنترنت', { 
      status: 503,
      headers: { 'Content-Type': 'text/plain' }
    });
  }
}

// استراتيجية Stale While Revalidate
async function staleWhileRevalidateStrategy(request) {
  const cache = await caches.open(DYNAMIC_CACHE);
  const cachedResponse = await cache.match(request);
  
  const fetchPromise = fetch(request)
    .then(networkResponse => {
      if (networkResponse.ok) {
        cache.put(request, networkResponse.clone());
      }
      return networkResponse;
    })
    .catch(error => {
      console.log('[Service Worker] فشل في إعادة التحقق:', error);
      return cachedResponse;
    });
  
  return cachedResponse || fetchPromise;
}

// معالجة رسائل من主线程
self.addEventListener('message', event => {
  const { type, payload } = event.data;
  
  switch (type) {
    case 'SKIP_WAITING':
      self.skipWaiting();
      break;
      
    case 'CLEAR_CACHE':
      clearAllCaches();
      break;
      
    case 'CACHE_URLS':
      cacheUrls(payload.urls);
      break;
      
    default:
      console.log('[Service Worker] رسالة غير معروفة:', type);
  }
});

// حذف جميع التخزين المؤقت
async function clearAllCaches() {
  const cacheNames = await caches.keys();
  await Promise.all(
    cacheNames.map(cacheName => caches.delete(cacheName))
  );
  console.log('[Service Worker] تم حذف جميع التخزين المؤقت');
}

// تخزين مجموعة من URLs
async function cacheUrls(urls) {
  const cache = await caches.open(DYNAMIC_CACHE);
  await cache.addAll(urls);
  console.log('[Service Worker] تم تخزين:', urls);
}

// معالجة الأخطاء العامة
self.addEventListener('error', event => {
  console.error('[Service Worker] خطأ:', event.message);
});

self.addEventListener('unhandledrejection', event => {
  console.error('[Service Worker] Promise مرفوض:', event.reason);
});
