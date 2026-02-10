
import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import toast from 'react-hot-toast';
import { shareImages } from '../../utils/shareUtils';

const ShareModal = ({ isOpen, onClose, selectedPhotos, eventUrl }) => {
    if (!isOpen) return null;

    const handleShare = async (platform) => {
        const text = "Check out these photos!";

        try {
            if (platform === 'native') {
                if (selectedPhotos.length > 0) {
                    await shareImages(selectedPhotos);
                } else {
                    // Fallback to sharing URL if no photos selected (though UI shouldn't allow this)
                    if (navigator.share) {
                        await navigator.share({
                            title: 'Event Gallery',
                            text: text,
                            url: eventUrl
                        });
                    }
                }
            } else if (platform === 'whatsapp') {
                window.open(`https://wa.me/?text=${encodeURIComponent(text + ' ' + eventUrl)}`, '_blank');
            } else if (platform === 'facebook') {
                window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(eventUrl)}`, '_blank');
            } else if (platform === 'instagram') {
                await navigator.clipboard.writeText(eventUrl);
                toast.success("Link copied! Open Instagram to share.");
                // Optional: Try to open Instagram app
                setTimeout(() => {
                    window.open('https://www.instagram.com/', '_blank');
                }, 1000);
            }
        } catch (error) {
            console.error("Share action failed:", error);
            toast.error("Could not complete share action.");
        }
        // onClose(); // Keep open? Maybe close.
    };

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                {/* Backdrop */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={onClose}
                    className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                />

                {/* Modal */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9, y: 20 }}
                    className="relative bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-6 w-full max-w-sm overflow-hidden"
                >
                    <div className="text-center mb-6">
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                            Share {selectedPhotos.length > 0 ? `${selectedPhotos.length} Photos` : 'Gallery'}
                        </h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                            Select a platform to share via
                        </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        {/* Native Share (Files) */}
                        {selectedPhotos.length > 0 && typeof navigator.share === 'function' && typeof navigator.canShare === 'function' && (
                            <button
                                onClick={() => handleShare('native')}
                                className="flex flex-col items-center justify-center gap-2 p-4 rounded-xl bg-gray-50 dark:bg-gray-700/50 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors border border-gray-200 dark:border-gray-600 group"
                            >
                                <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                                    </svg>
                                </div>
                                <span className="text-sm font-medium text-gray-700 dark:text-gray-200">Share Files</span>
                            </button>
                        )}

                        {/* WhatsApp */}
                        <button
                            onClick={() => handleShare('whatsapp')}
                            className="flex flex-col items-center justify-center gap-2 p-4 rounded-xl bg-green-50 dark:bg-green-900/20 hover:bg-green-100 dark:hover:bg-green-900/30 transition-colors border border-green-200 dark:border-green-800/50 group"
                        >
                            <div className="w-10 h-10 rounded-full bg-green-100 dark:bg-green-800/50 flex items-center justify-center text-green-600 dark:text-green-400 group-hover:scale-110 transition-transform">
                                {/* Simple WhatsApp icon */}
                                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" xmlns="http://www.w3.org/2000/svg"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.232-.298.347-.497.115-.198.058-.372-.029-.545-.087-.173-.793-1.933-1.09-2.636-.288-.693-.586-.605-.796-.605l-.693-.016c-.248 0-.645.09-1.002.478-.346.397-1.31 1.288-1.31 3.12 0 1.854 1.348 3.659 1.54 3.907.198.248 2.656 4.09 6.463 5.719 2.583 1.106 3.125.897 3.674.832.617-.074 1.898-.775 2.17-1.52.268-.745.268-1.385.198-1.51-.069-.124-.267-.198-.565-.347z" /></svg>
                            </div>
                            <span className="text-sm font-medium text-gray-700 dark:text-gray-200">WhatsApp</span>
                        </button>

                        {/* Facebook */}
                        <button
                            onClick={() => handleShare('facebook')}
                            className="flex flex-col items-center justify-center gap-2 p-4 rounded-xl bg-blue-50 dark:bg-blue-900/20 hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors border border-blue-200 dark:border-blue-800/50 group"
                        >
                            <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-800/50 flex items-center justify-center text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform">
                                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" xmlns="http://www.w3.org/2000/svg"><path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" /></svg>
                            </div>
                            <span className="text-sm font-medium text-gray-700 dark:text-gray-200">Facebook</span>
                        </button>

                        {/* Instagram */}
                        <button
                            onClick={() => handleShare('instagram')}
                            className="flex flex-col items-center justify-center gap-2 p-4 rounded-xl bg-pink-50 dark:bg-pink-900/20 hover:bg-pink-100 dark:hover:bg-pink-900/30 transition-colors border border-pink-200 dark:border-pink-800/50 group"
                        >
                            <div className="w-10 h-10 rounded-full bg-pink-100 dark:bg-pink-800/50 flex items-center justify-center text-pink-600 dark:text-pink-400 group-hover:scale-110 transition-transform">
                                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" xmlns="http://www.w3.org/2000/svg"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" /></svg>
                            </div>
                            <span className="text-sm font-medium text-gray-700 dark:text-gray-200">Instagram</span>
                        </button>
                    </div>

                    <button
                        onClick={onClose}
                        className="w-full mt-6 py-3 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 font-semibold rounded-xl hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                    >
                        Cancel
                    </button>
                </motion.div>
            </div>
        </AnimatePresence>
    );
};

export default ShareModal;
