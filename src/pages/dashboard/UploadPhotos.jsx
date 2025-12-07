import { useState, useEffect } from "react";
import axios from "axios";
import { useAppContext } from "../../context/AppContext"; // For auth

const UploadPhotos = ({ eventId, eventName, onClose }) => {
  const { user } = useAppContext();
  const [files, setFiles] = useState([]); // ✅ Multiple files
  const [previews, setPreviews] = useState([]);
  const [loading, setLoading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  // ✅ Validate eventId
  useEffect(() => {
    if (!eventId) {
      alert("Event ID missing");
      onClose?.();
    }
  }, [eventId, onClose]);

  const handleFileChange = (e) => {
    const selected = Array.from(e.target.files);
    if (selected.length > 50) { // ✅ From previous answer
      alert("Max 50 photos per batch");
      e.target.value = "";
      return;
    }
    setFiles(selected);
    
    // Generate previews
    const previewUrls = selected.map(file => URL.createObjectURL(file));
    setPreviews(previewUrls);
  };

  const uploadToServer = async () => {
    if (!files.length) return alert("Please select photos");

    try {
      setLoading(true);
      setUploadProgress(0);
      
      const formData = new FormData();
      formData.append("eventId", eventId); // ✅ Backend expects this
      files.forEach((file) => {
        formData.append("images", file); // ✅ Matches multer.array("images", 20)
      });

      const res = await axios.post(
        "http://localhost:5000/api/upload/" + eventId, // ✅ Matches route
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
          withCredentials: true, // ✅ Auth
          onUploadProgress: (progressEvent) => {
            const percent = Math.round(
              (progressEvent.loaded * 100) / progressEvent.total
            );
            setUploadProgress(percent);
          },
        }
      );

      alert(`✅ ${res.data.photos?.length || files.length} photos uploaded to ${eventName}!`);
      
      // Reset + close
      setFiles([]);
      setPreviews([]);
      onClose?.(); // ✅ Auto-close & refresh events
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || "Upload failed");
    } finally {
      setLoading(false);
      setUploadProgress(0);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-white dark:bg-gray-800 max-w-4xl max-h-[90vh] w-full rounded-2xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                Upload to: {eventName}
              </h2>
              <p className="text-sm text-gray-500 mt-1">
                {files.length} photo(s) selected • Max 50 per batch
              </p>
            </div>
            <button
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700 p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
            >
              ✕
            </button>
          </div>
          
          {/* Progress */}
          {loading && (
            <div className="mt-4">
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-indigo-500 h-2 rounded-full transition-all"
                  style={{ width: `${uploadProgress}%` }}
                />
              </div>
              <p className="text-sm text-gray-500 mt-1">{uploadProgress}%</p>
            </div>
          )}
        </div>

        {/* Upload Area */}
        <div className="p-6">
          <label
            htmlFor="fileInput"
            className="
              border-2 border-dashed rounded-xl w-full p-12 cursor-pointer
              flex flex-col items-center justify-center
              border-indigo-300 dark:border-indigo-500
              hover:bg-indigo-50 dark:hover:bg-indigo-900/30
              transition-all
            "
          >
            {previews.length ? (
              <div className="grid grid-cols-3 gap-4 max-h-96 overflow-y-auto">
                {previews.map((src, i) => (
                  <img key={i} src={src} className="w-24 h-24 object-cover rounded-lg" />
                ))}
              </div>
            ) : (
              <>
                <svg className="w-16 h-16 text-indigo-400 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M3 16.5L7.5 12m0 0l3.75 3.75M7.5 12V3m9 9l3.75 3.75M16.5 12V3" />
                </svg>
                <p className="text-lg font-medium text-gray-700 dark:text-gray-300">
                  Drag & Drop or Click (up to 50 photos)
                </p>
              </>
            )}
          </label>
          <input
            id="fileInput"
            type="file"
            multiple // ✅ Bulk upload
            accept="image/*"
            className="hidden"
            onChange={handleFileChange}
          />
        </div>

        {/* Buttons */}
        <div className="p-6 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900/50">
          <div className="flex gap-3 justify-end">
            <button
              onClick={onClose}
              disabled={loading}
              className="px-6 py-2 text-gray-700 font-medium rounded-xl hover:bg-gray-200 dark:hover:bg-gray-700 disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              onClick={uploadToServer}
              disabled={loading || !files.length}
              className="
                px-6 py-2 bg-indigo-500 hover:bg-indigo-600 text-white font-semibold rounded-xl 
                shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all
                disabled:bg-indigo-400 disabled:cursor-not-allowed
              "
            >
              {loading ? "Uploading..." : `Upload ${files.length} Photo${files.length !== 1 ? 's' : ''}`}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UploadPhotos;
