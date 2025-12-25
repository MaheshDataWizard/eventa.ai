/**
 * Image Cache Utility
 * Caches image blobs in IndexedDB to reduce server costs
 * Images are cached by their key (unique identifier) and can be retrieved instantly
 */

const DB_NAME = "EventImageCacheDB";
const STORE_NAME = "imageBlobs";
const VERSION = 1;

let db = null;

/**
 * Initialize IndexedDB for image caching
 */
export const initImageCache = () => {
  return new Promise((resolve, reject) => {
    if (db) {
      resolve(db);
      return;
    }

    const request = indexedDB.open(DB_NAME, VERSION);

    request.onerror = () => {
      console.error("Failed to open image cache DB:", request.error);
      reject(request.error);
    };

    request.onsuccess = () => {
      db = request.result;
      resolve(db);
    };

    request.onupgradeneeded = (event) => {
      const database = event.target.result;
      
      // Create object store if it doesn't exist
      if (!database.objectStoreNames.contains(STORE_NAME)) {
        const store = database.createObjectStore(STORE_NAME, { keyPath: "key" });
        // Create index for event-based queries
        store.createIndex("shareCode", "shareCode", { unique: false });
        // Create index for cache expiration
        store.createIndex("cachedAt", "cachedAt", { unique: false });
      }
    };
  });
};

/**
 * Cache an image blob
 * @param {string} key - Unique image key (from server)
 * @param {string} shareCode - Event share code
 * @param {Blob} blob - Image blob data
 * @param {string} originalUrl - Original server URL (for reference)
 */
export const cacheImage = async (key, shareCode, blob, originalUrl) => {
  try {
    if (!db) await initImageCache();

    const tx = db.transaction(STORE_NAME, "readwrite");
    const store = tx.objectStore(STORE_NAME);

    const cacheEntry = {
      key,
      shareCode,
      blob,
      originalUrl,
      cachedAt: Date.now(),
      expiresAt: Date.now() + 30 * 24 * 60 * 60 * 1000, // 30 days cache
    };

    await store.put(cacheEntry);
    return true;
  } catch (error) {
    console.error("Error caching image:", error);
    return false;
  }
};

/**
 * Get cached image blob URL
 * @param {string} key - Unique image key
 * @returns {string|null} - Blob URL or null if not cached/expired
 */
export const getCachedImageUrl = async (key) => {
  try {
    if (!db) await initImageCache();

    const tx = db.transaction(STORE_NAME, "readonly");
    const store = tx.objectStore(STORE_NAME);
    const cached = await store.get(key);

    if (cached && cached.expiresAt > Date.now()) {
      // Return blob URL from cached blob
      return URL.createObjectURL(cached.blob);
    }

    // Clean up expired entry
    if (cached && cached.expiresAt <= Date.now()) {
      const writeTx = db.transaction(STORE_NAME, "readwrite");
      const writeStore = writeTx.objectStore(STORE_NAME);
      await writeStore.delete(key);
    }

    return null;
  } catch (error) {
    console.error("Error getting cached image:", error);
    return null;
  }
};

/**
 * Fetch and cache an image from server
 * @param {string} url - Image URL from server
 * @param {string} key - Unique image key
 * @param {string} shareCode - Event share code
 * @returns {string} - Blob URL (either cached or newly fetched)
 */
export const fetchAndCacheImage = async (url, key, shareCode) => {
  try {
    // First check cache
    const cachedUrl = await getCachedImageUrl(key);
    if (cachedUrl) {
      return cachedUrl;
    }

    // Fetch from server
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Failed to fetch image: ${response.statusText}`);
    }

    const blob = await response.blob();
    
    // Cache the blob
    await cacheImage(key, shareCode, blob, url);

    // Return blob URL
    return URL.createObjectURL(blob);
  } catch (error) {
    console.error("Error fetching and caching image:", error);
    // Fallback to original URL if caching fails
    return url;
  }
};

/**
 * Preload and cache multiple images
 * @param {Array} images - Array of {key, url} objects
 * @param {string} shareCode - Event share code
 * @param {Function} onProgress - Optional progress callback
 */
export const preloadImages = async (images, shareCode, onProgress) => {
  const results = [];
  const total = images.length;

  for (let i = 0; i < images.length; i++) {
    const { key, url } = images[i];
    try {
      const blobUrl = await fetchAndCacheImage(url, key, shareCode);
      results.push({ key, url: blobUrl, success: true });
      
      if (onProgress) {
        onProgress(i + 1, total);
      }
    } catch (error) {
      console.error(`Failed to preload image ${key}:`, error);
      results.push({ key, url, success: false });
    }
  }

  return results;
};

/**
 * Clear cache for a specific event
 * @param {string} shareCode - Event share code
 */
export const clearEventCache = async (shareCode) => {
  try {
    if (!db) await initImageCache();

    const tx = db.transaction(STORE_NAME, "readwrite");
    const store = tx.objectStore(STORE_NAME);
    const index = store.index("shareCode");
    
    const range = IDBKeyRange.only(shareCode);
    const request = index.openCursor(range);

    return new Promise((resolve, reject) => {
      request.onsuccess = (event) => {
        const cursor = event.target.result;
        if (cursor) {
          cursor.delete();
          cursor.continue();
        } else {
          resolve();
        }
      };
      request.onerror = () => reject(request.error);
    });
  } catch (error) {
    console.error("Error clearing event cache:", error);
  }
};

/**
 * Clear all expired cache entries
 */
export const clearExpiredCache = async () => {
  try {
    if (!db) await initImageCache();

    const tx = db.transaction(STORE_NAME, "readwrite");
    const store = tx.objectStore(STORE_NAME);
    const index = store.index("cachedAt");
    const range = IDBKeyRange.upperBound(Date.now());
    const request = index.openCursor(range);

    return new Promise((resolve, reject) => {
      request.onsuccess = (event) => {
        const cursor = event.target.result;
        if (cursor) {
          const entry = cursor.value;
          if (entry.expiresAt <= Date.now()) {
            cursor.delete();
          }
          cursor.continue();
        } else {
          resolve();
        }
      };
      request.onerror = () => reject(request.error);
    });
  } catch (error) {
    console.error("Error clearing expired cache:", error);
  }
};

/**
 * Get cache size estimate
 */
export const getCacheSize = async () => {
  try {
    if (!db) await initImageCache();

    const tx = db.transaction(STORE_NAME, "readonly");
    const store = tx.objectStore(STORE_NAME);
    const request = store.getAll();

    return new Promise((resolve, reject) => {
      request.onsuccess = () => {
        const entries = request.result;
        let totalSize = 0;
        entries.forEach((entry) => {
          if (entry.blob && entry.blob.size) {
            totalSize += entry.blob.size;
          }
        });
        resolve({
          count: entries.length,
          size: totalSize,
          sizeMB: (totalSize / (1024 * 1024)).toFixed(2),
        });
      };
      request.onerror = () => reject(request.error);
    });
  } catch (error) {
    console.error("Error getting cache size:", error);
    return { count: 0, size: 0, sizeMB: 0 };
  }
};

/**
 * Clear all cache
 */
export const clearAllCache = async () => {
  try {
    if (!db) await initImageCache();

    const tx = db.transaction(STORE_NAME, "readwrite");
    const store = tx.objectStore(STORE_NAME);
    await store.clear();
    return true;
  } catch (error) {
    console.error("Error clearing all cache:", error);
    return false;
  }
};

