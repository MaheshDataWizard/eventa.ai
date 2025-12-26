import { useState, useEffect, useRef } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import {
  initDB,
  cachePhotos,
  getCachedPhotos,
} from "../utils/galleryCache.js";
import {
  initImageCache,
  getCachedImageUrl,
  fetchAndCacheImage,
  preloadImages,
  clearExpiredCache,
} from "../utils/imageCache.js";
import { ITEMS_PER_PAGE } from "../constants/gallery.js";

export const useGalleryData = (shareCode, backendUrl, isPrivateRoute = false) => {
  const [photos, setPhotos] = useState([]);
  const [eventInfo, setEventInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [cacheStatus, setCacheStatus] = useState("checking");
  const [preloadProgress, setPreloadProgress] = useState(0);
  const [routeType, setRouteType] = useState(null); // 'public' | 'private'
  const blobUrlRefs = useRef(new Map());

  // ✅ PERFECT ROUTE SELECTION
  const getGalleryUrl = (type) => {
    return type === 'private'
      ? `${backendUrl}/api/public/private/${shareCode}`
      : `${backendUrl}/api/public/gallery/${shareCode}`;
  };

  useEffect(() => {
    initDB().catch(console.error);
    initImageCache().catch(console.error);
    clearExpiredCache().catch(console.error);
  }, []);

  useEffect(() => {
    const fetchGallery = async () => {
      try {
        setLoading(true);
        setCacheStatus("checking");
        setError(null);
        setRouteType(null);

        // 1. TRY CACHE FIRST (instant)
        const cachedData = await getCachedPhotos(shareCode);
        if (cachedData) {
          setEventInfo(cachedData.eventInfo);
          setRouteType(cachedData.routeType || 'public');

          const photosWithBlobUrls = await Promise.all(
            cachedData.photos.map(async (photo) => {
              const originalUrl = photo.originalUrl || photo.url;
              const blobUrl = await getCachedImageUrl(photo.key);
              if (blobUrl) {
                blobUrlRefs.current.set(photo.key, blobUrl);
                return { ...photo, url: blobUrl, originalUrl, cached: true };
              }
              const newBlobUrl = await fetchAndCacheImage(originalUrl, photo.key, shareCode);
              blobUrlRefs.current.set(photo.key, newBlobUrl);
              return { ...photo, url: newBlobUrl, originalUrl, cached: false };
            })
          );

          setPhotos(photosWithBlobUrls);
          setCacheStatus("cached");
          toast.success("Loaded from cache! ⚡", { duration: 2000 });
          fetchFreshData(); // Background refresh
          return;
        }

        // 2. NO CACHE: Smart route selection
        setCacheStatus("fetching");
        
        let data;
        let usedRouteType;

        // ✅ STRATEGY: Use isPrivateRoute param OR try public first
        if (isPrivateRoute) {
          // Direct private route request
          const { data: privateData } = await axios.get(getGalleryUrl('private'), { withCredentials: true });
          data = privateData;
          usedRouteType = 'private';
        } else {
          // Try public first, fallback to private
          try {
            const { data: publicData } = await axios.get(getGalleryUrl('public'), { withCredentials: true });
            data = publicData;
            usedRouteType = 'public';
          } catch (publicError) {
            if (publicError.response?.status === 403 || publicError.response?.status === 404) {
              // Try private route
              const { data: privateData } = await axios.get(getGalleryUrl('private'), { withCredentials: true });
              data = privateData;
              usedRouteType = 'private';
            } else {
              throw publicError;
            }
          }
        }

        if (!data.success) {
          throw new Error(data.message || "Failed to load gallery");
        }

        setRouteType(usedRouteType);

        // 3. Process data
        const newEventInfo = {
          shareCode: data.event.shareCode,
          eventName: data.event.eventName,
          photographer: data.event.photographer,
          photosCount: data.event.photosCount,
          isPublic: data.event.isPublic,
          routeType: usedRouteType,
        };

        const newPhotos = data.images.map((img, i) => ({
          id: i + 1,
          key: img.key,
          url: img.url,
          originalUrl: img.url,
          size: img.size,
        }));

        setEventInfo(newEventInfo);
        await cachePhotos(shareCode, newPhotos, newEventInfo);
        setPhotos(newPhotos);
        setCacheStatus("cached");
        setLoading(false);

        // 4. Image caching pipeline
        toast.success("Loading images... 📱", { duration: 2000 });
        await cacheImages(newPhotos, shareCode);

      } catch (err) {
        console.error("Gallery fetch error:", err);
        if (err.response?.status === 403) {
          setError("This is a private event. Please log in as the photographer.");
        } else if (err.response?.status === 404) {
          setError("Event not found.");
        } else if (err.response?.status === 401) {
          setError("Authentication required for private event.");
        } else {
          setError(err.message || "Failed to load photos.");
        }
      } finally {
        setLoading(false);
      }
    };

    const cacheImages = async (newPhotos, shareCode) => {
      const visiblePhotos = newPhotos.slice(0, ITEMS_PER_PAGE * 2);
      const visibleWithBlobs = await Promise.all(
        visiblePhotos.map(async (photo) => {
          const blobUrl = await fetchAndCacheImage(photo.url, photo.key, shareCode);
          blobUrlRefs.current.set(photo.key, blobUrl);
          return { ...photo, url: blobUrl, originalUrl: photo.url, cached: true };
        })
      );

      setPhotos((prev) => {
        const updated = [...prev];
        visibleWithBlobs.forEach((photo) => {
          const index = updated.findIndex((p) => p.key === photo.key);
          if (index !== -1) updated[index] = photo;
        });
        return updated;
      });

      // Preload remaining
      const remainingPhotos = newPhotos.slice(ITEMS_PER_PAGE * 2);
      if (remainingPhotos.length > 0) {
        preloadImages(
          remainingPhotos.map((p) => ({ key: p.key, url: p.url })),
          shareCode,
          (current, total) => setPreloadProgress(Math.round((current / total) * 100))
        ).then((results) => {
          setPhotos((prev) => {
            const updated = [...prev];
            results.forEach((result) => {
              if (result.success) {
                const index = updated.findIndex((p) => p.key === result.key);
                if (index !== -1) {
                  blobUrlRefs.current.set(result.key, result.url);
                  updated[index] = {
                    ...updated[index],
                    url: result.url,
                    originalUrl: updated[index].originalUrl || updated[index].url,
                    cached: true,
                  };
                }
              }
            });
            return updated;
          });
          setPreloadProgress(100);
          toast.success("All images cached! 🎉", { duration: 2000 });
        });
      }
    };

    const fetchFreshData = async () => {
      if (!routeType) return;
      try {
        const { data } = await axios.get(getGalleryUrl(routeType), { withCredentials: true });
        if (data.success) {
          const newEventInfo = {
            ...eventInfo,
            routeType,
          };
          const newPhotos = data.images.map((img, i) => ({
            id: i + 1,
            key: img.key,
            url: img.url,
            size: img.size,
          }));
          await cachePhotos(shareCode, newPhotos, newEventInfo);
          await cacheImages(newPhotos, shareCode);
        }
      } catch (err) {
        console.log("Background refresh failed:", err);
      }
    };

    if (shareCode) fetchGallery();
  }, [shareCode, backendUrl, isPrivateRoute]);

  useEffect(() => {
    return () => {
      blobUrlRefs.current.forEach((url) => {
        if (url?.startsWith("blob:")) URL.revokeObjectURL(url);
      });
      blobUrlRefs.current.clear();
    };
  }, []);

  return {
    photos,
    eventInfo,
    loading,
    error,
    cacheStatus,
    preloadProgress,
    routeType,
  };
};
