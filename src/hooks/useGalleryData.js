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

export const useGalleryData = (shareCode, backendUrl) => {
  const [photos, setPhotos] = useState([]);
  const [eventInfo, setEventInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [cacheStatus, setCacheStatus] = useState("checking");
  const [preloadProgress, setPreloadProgress] = useState(0);
  const blobUrlRefs = useRef(new Map());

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

        // 1. FIRST: Try cache (instant load)
        const cachedData = await getCachedPhotos(shareCode);
        if (cachedData) {
          setEventInfo(cachedData.eventInfo);

          // Convert cached photos to use blob URLs from image cache
          const photosWithBlobUrls = await Promise.all(
            cachedData.photos.map(async (photo) => {
              const originalUrl = photo.originalUrl || photo.url;
              const blobUrl = await getCachedImageUrl(photo.key);
              if (blobUrl) {
                blobUrlRefs.current.set(photo.key, blobUrl);
                return { ...photo, url: blobUrl, originalUrl, cached: true };
              }
              const newBlobUrl = await fetchAndCacheImage(
                originalUrl,
                photo.key,
                shareCode
              );
              blobUrlRefs.current.set(photo.key, newBlobUrl);
              return { ...photo, url: newBlobUrl, originalUrl, cached: false };
            })
          );

          setPhotos(photosWithBlobUrls);
          setCacheStatus("cached");
          toast.success("Loaded from cache! ⚡", { duration: 2000 });

          fetchFreshData();
          return;
        }

        // 2. NO CACHE: Fetch from server
        setCacheStatus("fetching");
        const { data } = await axios.get(
          `${backendUrl}/api/public/gallery/${shareCode}`,
          { withCredentials: true }
        );

        if (!data.success) throw new Error(data.message);

        const newEventInfo = {
          eventName: data.event.eventName,
          photographer: data.event.photographer,
          photosCount: data.event.photosCount,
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

        toast.success("Loading images... 📱", { duration: 2000 });

        const visiblePhotos = newPhotos.slice(0, ITEMS_PER_PAGE * 2);
        const visibleWithBlobs = await Promise.all(
          visiblePhotos.map(async (photo) => {
            const blobUrl = await fetchAndCacheImage(
              photo.url,
              photo.key,
              shareCode
            );
            blobUrlRefs.current.set(photo.key, blobUrl);
            return {
              ...photo,
              url: blobUrl,
              originalUrl: photo.originalUrl,
              cached: true,
            };
          })
        );

        setPhotos((prev) => {
          const updated = [...prev];
          visibleWithBlobs.forEach((photo) => {
            const index = updated.findIndex((p) => p.key === photo.key);
            if (index !== -1) {
              updated[index] = photo;
            }
          });
          return updated;
        });

        const remainingPhotos = newPhotos.slice(ITEMS_PER_PAGE * 2);
        if (remainingPhotos.length > 0) {
          preloadImages(
            remainingPhotos.map((p) => ({ key: p.key, url: p.url })),
            shareCode,
            (current, total) => {
              setPreloadProgress(Math.round((current / total) * 100));
            }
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
                      originalUrl:
                        updated[index].originalUrl || updated[index].url,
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
      } catch (err) {
        setError("Event not found");
        console.error("Gallery fetch error:", err);
      } finally {
        setLoading(false);
      }
    };

    const fetchFreshData = async () => {
      try {
        const { data } = await axios.get(
          `${backendUrl}/api/public/gallery/${shareCode}`,
          { withCredentials: true }
        );

        if (data.success) {
          const newEventInfo = {
            eventName: data.event.eventName,
            photographer: data.event.photographer,
            photosCount: data.event.photosCount,
          };
          const newPhotos = data.images.map((img, i) => ({
            id: i + 1,
            key: img.key,
            url: img.url,
            size: img.size,
          }));

          setEventInfo(newEventInfo);
          await cachePhotos(shareCode, newPhotos, newEventInfo);

          const photosWithBlobs = await Promise.all(
            newPhotos.map(async (photo) => {
              const originalUrl = photo.originalUrl || photo.url;
              const blobUrl = await getCachedImageUrl(photo.key);
              if (blobUrl) {
                blobUrlRefs.current.set(photo.key, blobUrl);
                return { ...photo, url: blobUrl, originalUrl, cached: true };
              }
              const newBlobUrl = await fetchAndCacheImage(
                originalUrl,
                photo.key,
                shareCode
              );
              blobUrlRefs.current.set(photo.key, newBlobUrl);
              return {
                ...photo,
                url: newBlobUrl,
                originalUrl,
                cached: false,
              };
            })
          );

          setPhotos(photosWithBlobs);
        }
      } catch (err) {
        console.log("Background refresh failed:", err);
      }
    };

    if (shareCode) fetchGallery();
  }, [shareCode, backendUrl]);

  useEffect(() => {
    return () => {
      blobUrlRefs.current.forEach((url) => {
        if (url && url.startsWith("blob:")) {
          URL.revokeObjectURL(url);
        }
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
  };
};

