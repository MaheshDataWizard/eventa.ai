// IndexedDB setup for metadata caching (event info, photo list)
const DB_NAME = "PhotoGalleryDB";
const STORE_NAME = "photos";
let db;

export const initDB = () => {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1);

    request.onerror = () => reject(request.error);
    request.onsuccess = () => {
      db = request.result;
      resolve(db);
    };

    request.onupgradeneeded = (e) => {
      db = e.target.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: "shareCode" });
      }
    };
  });
};

export const cachePhotos = async (shareCode, photos, eventInfo) => {
  if (!db) return;

  const tx = db.transaction(STORE_NAME, "readwrite");
  const store = tx.objectStore(STORE_NAME);
  await store.put({
    shareCode,
    photos,
    eventInfo,
    cachedAt: Date.now(),
    expiresAt: Date.now() + 7 * 24 * 60 * 60 * 1000, // 7 days cache
  });
};

export const getCachedPhotos = async (shareCode) => {
  if (!db) return null;

  const tx = db.transaction(STORE_NAME, "readonly");
  const store = tx.objectStore(STORE_NAME);
  const cached = await store.get(shareCode);

  if (cached && cached.expiresAt > Date.now()) {
    return {
      photos: cached.photos,
      eventInfo: cached.eventInfo,
    };
  }
  return null;
};

