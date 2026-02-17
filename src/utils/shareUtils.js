
import toast from "react-hot-toast";

/**
 * Shares multiple image files using the Web Share API.
 * @param {Array<{url: string, title?: string}>} photos - List of photos to share.
 */
export const shareImages = async (photos) => {
    const toastId = toast.loading("Preparing images...");

    try {
        // 1. Check if Web Share API is supported for files
        if (!navigator.canShare) {
            throw new Error("Sharing not supported on this browser.");
        }

        // 2. Fetch images as blobs
        const filesArray = await Promise.all(
            photos.map(async (photo, index) => {
                const response = await fetch(photo.url, { mode: 'cors' });
                const blob = await response.blob();
                const mimeType = blob.type;
                const ext = mimeType.split('/')[1] || 'jpg';
                const filename = `shared-photo-${index + 1}.${ext}`;
                return new File([blob], filename, { type: mimeType });
            })
        );

        // 3. Verify if files can be shared
        if (!navigator.canShare({ files: filesArray })) {
            throw new Error("Your browser doesn't support sharing these files.");
        }

        // 4. Share
        await navigator.share({
            files: filesArray,
            title: 'Check out these photos!',
            text: 'Here are some photos from the event.',
        });

        toast.success("Shared successfully!", { id: toastId });
    } catch (error) {
        console.error("Share failed:", error);
        if (error.name !== "AbortError") {
            toast.error("Could not share files directly. Try downloading them.", { id: toastId });
        } else {
            toast.dismiss(toastId);
        }
    }
};

/**
 * Generates sharing links for social media.
 * @param {string} url - The URL to share (usually the gallery link).
 * @param {string} text - Optional text to accompany the link.
 */
export const getSocialShareLinks = (url, text = "") => {
    const encodedUrl = encodeURIComponent(url);
    const encodedText = encodeURIComponent(text);

    return {
        whatsapp: `https://wa.me/?text=${encodedText}%20${encodedUrl}`,
        facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
        // Instagram doesn't have a direct web share URL for posts
        instagram: null,
    };
};
