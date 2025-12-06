import React, { useState } from "react";
import QRCode from "react-qr-code";

const QRModal = ({ isOpen, onClose, shareUrl, eventName }) => {
  const [isCopied, setIsCopied] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);

  if (!isOpen) return null;

  // Download QR as PNG
  const downloadQR = () => {
    setIsDownloading(true);
    const canvas = document.createElement('canvas');
    const qrElement = document.querySelector('svg');
    
    if (qrElement && qrElement.tagName === 'svg') {
      const svgData = new XMLSerializer().serializeToString(qrElement);
      const canvasImageSize = 300;
      const ctx = canvas.getContext('2d');
      
      canvas.width = canvasImageSize;
      canvas.height = canvasImageSize;
      
      const img = new Image();
      img.onload = () => {
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, canvasImageSize, canvasImageSize);
        ctx.drawImage(img, 0, 0, canvasImageSize, canvasImageSize);
        
        const link = document.createElement('a');
        link.download = `${eventName.replace(/\s+/g, '_')}_QR.png`;
        link.href = canvas.toDataURL();
        link.click();
        
        setIsDownloading(false);
      };
      
      img.src = 'data:image/svg+xml;base64,' + btoa(svgData);
    }
  };

  const copyToClipboard = () => {
    if (navigator?.clipboard) {
      navigator.clipboard.writeText(shareUrl || "");
    } else {
      const input = document.createElement("textarea");
      input.value = shareUrl || "";
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      input.remove();
    }
    
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
         onClick={onClose}
    >
      <div
        className="bg-white/95 dark:bg-gray-800/95 backdrop-blur-xl rounded-2xl shadow-2xl max-w-md w-full mx-4 border border-white/20"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-6 border-b border-white/20">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-black dark:text-white">
              Share {eventName}
            </h2>

            <button
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-white text-2xl font-bold hover:scale-110 transition-transform"
              aria-label="Close modal"
            >
              ×
            </button>
          </div>
        </div>

        {/* QR Code + URL */}
        <div className="p-6 space-y-6">
          <div className="flex flex-col items-center space-y-4">
            <div className="bg-white/80 dark:bg-gray-900/80 p-6 rounded-2xl border border-white/30 shadow-lg backdrop-blur-md relative">
              <QRCode
                value={shareUrl || ""}
                size={200}
                bgColor="#FFFFFF"
                fgColor="#000000"
                level="H"
              />
              
              {/* Download QR Button */}
              <button
                onClick={downloadQR}
                disabled={isDownloading}
                className="absolute -top-3 -right-3 bg-white dark:bg-gray-900 shadow-lg rounded-full p-2 border-2 border-white hover:scale-110 transition-all duration-200 hover:shadow-xl active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                title="Download QR Code"
              >
                {isDownloading ? (
                  <svg className="w-5 h-5 text-gray-500 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                ) : (
                  <svg className="w-5 h-5 text-gray-700 dark:text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10l-5.5 5.5m0 0L12 21l5.5-5.5m-5.5 5.5V8a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v7.5" />
                  </svg>
                )}
              </button>
            </div>

            <div className="text-center">
              <p className="text-sm text-gray-600 dark:text-gray-300 mb-2 font-medium">
                Scan to visit event
              </p>

              <div className="bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-900/50 dark:to-gray-800/50 
                             px-4 py-3 rounded-xl border border-gray-200/50 dark:border-gray-700/50 backdrop-blur-sm">
                <p className="text-sm font-mono text-gray-900 dark:text-gray-100 break-all">
                  {shareUrl}
                </p>
              </div>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex gap-3 pt-4">
            <button
              onClick={copyToClipboard}
              className={`flex-1 py-3 px-6 rounded-xl font-semibold shadow-lg hover:shadow-2xl 
                         transform hover:-translate-y-1 transition-all duration-200 active:scale-95
                         ${isCopied 
                           ? 'bg-green-500 hover:bg-green-600 from-green-500 to-green-600' 
                           : 'bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white'
                         }`}
            >
              {isCopied ? (
                <>
                  <svg className="w-5 h-5 inline mr-2 animate-bounce" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  Copied!
                </>
              ) : (
                "Copy Link"
              )}
            </button>

            <button
              onClick={onClose}
              className="flex-1 bg-white/80 dark:bg-gray-700/80 backdrop-blur-sm text-gray-900 dark:text-white 
                         py-3 px-6 rounded-xl font-semibold border border-gray-200/50 dark:border-gray-600/50
                         shadow-lg hover:shadow-xl hover:bg-white/90 dark:hover:bg-gray-600/90
                         transform hover:-translate-y-1 transition-all duration-200 active:scale-95"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QRModal;
