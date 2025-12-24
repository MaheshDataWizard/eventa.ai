import { useState, useEffect, useCallback } from "react";
import axios from "axios";
import { useAppContext } from "../../context/AppContext";

const UploadPhotos = ({ eventId, eventName, onClose }) => {
  const { user, backendUrl } = useAppContext();
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [currentBatch, setCurrentBatch] = useState(0);
  const [totalBatches, setTotalBatches] = useState(0);
  const [uploadStats, setUploadStats] = useState({
    total: 0,
    completed: 0,
    failed: 0,
    current: 0
  });
  const [errors, setErrors] = useState([]);
  const [isRetrying, setIsRetrying] = useState(false);

  const BATCH_SIZE = 50; // Upload 50 files concurrently
  const MAX_RETRIES = 3;
  const RETRY_DELAY = 1000; // 1 second

  useEffect(() => {
    if (!eventId) {
      alert("Event ID missing");
      onClose?.();
    }
  }, [eventId, onClose]);

  const handleFileChange = (e) => {
    const selected = Array.from(e.target.files);
    if (selected.length > 1000) {
      alert("Max 1000 photos per session");
      e.target.value = "";
      return;
    }

    // Validate file types
    const invalidFiles = selected.filter(file => !file.type.startsWith('image/'));
    if (invalidFiles.length > 0) {
      alert(`Invalid file types: ${invalidFiles.map(f => f.name).join(', ')}. Only images allowed.`);
      e.target.value = "";
      return;
    }

    // Validate file sizes (50MB max per file)
    const maxSize = 50 * 1024 * 1024;
    const oversizedFiles = selected.filter(file => file.size > maxSize);
    if (oversizedFiles.length > 0) {
      alert(`Files too large: ${oversizedFiles.map(f => f.name).join(', ')}. Max 50MB per file.`);
      e.target.value = "";
      return;
    }

    setFiles(selected);
    setErrors([]);
  };

  const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

  const uploadFileToR2 = async (fileData, retryCount = 0) => {
    try {
      const response = await fetch(fileData.signedUrl, {
        method: 'PUT',
        body: fileData.file,
        headers: {
          'Content-Type': fileData.file.type,
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      return { success: true, id: fileData.id };
    } catch (error) {
      if (retryCount < MAX_RETRIES) {
        await sleep(RETRY_DELAY * (retryCount + 1)); // Exponential backoff
        return uploadFileToR2(fileData, retryCount + 1);
      }
      return { success: false, id: fileData.id, error: error.message };
    }
  };

  const uploadBatch = async (batchFiles) => {
    const uploadPromises = batchFiles.map(fileData => uploadFileToR2(fileData));
    const results = await Promise.allSettled(uploadPromises);

    return results.map((result, index) => ({
      id: batchFiles[index].id,
      success: result.status === 'fulfilled' ? result.value.success : false,
      error: result.status === 'rejected' ? result.reason : result.value.error
    }));
  };

  const confirmUploads = async (uploadResults) => {
    try {
      const response = await axios.post(
        `${backendUrl}/api/upload/confirm`,
        { uploadResults },
        { withCredentials: true }
      );
      return response.data;
    } catch (error) {
      console.error('Error confirming uploads:', error);
      throw error;
    }
  };

  const uploadToR2 = useCallback(async () => {
    if (!files.length) return alert("Please select photos");

    try {
      setLoading(true);
      setUploadProgress(0);
      setCurrentBatch(0);
      setUploadStats({
        total: files.length,
        completed: 0,
        failed: 0,
        current: 0
      });
      setErrors([]);

      // Prepare file data for backend
      const fileData = files.map(file => ({
        name: file.name,
        size: file.size,
        type: file.type
      }));

      // Get signed URLs from backend
      const urlResponse = await axios.post(
        `${backendUrl}/api/upload/generate-urls`,
        { eventId, files: fileData },
        { withCredentials: true }
      );

      if (!urlResponse.data.success) {
        throw new Error(urlResponse.data.message);
      }

      const { uploadUrls } = urlResponse.data.data;
      const batches = [];

      // Create batches
      for (let i = 0; i < uploadUrls.length; i += BATCH_SIZE) {
        batches.push(uploadUrls.slice(i, i + BATCH_SIZE));
      }

      setTotalBatches(batches.length);
      const allResults = [];

      // Process batches
      for (let batchIndex = 0; batchIndex < batches.length; batchIndex++) {
        setCurrentBatch(batchIndex + 1);

        const batch = batches[batchIndex].map(urlData => ({
          ...urlData,
          file: files.find(f => f.name === urlData.key.split('/').pop().split('_').slice(2).join('_'))
        }));

        const batchResults = await uploadBatch(batch);
        allResults.push(...batchResults);

        // Update stats
        const batchCompleted = batchResults.filter(r => r.success).length;
        const batchFailed = batchResults.filter(r => !r.success).length;

        setUploadStats(prev => ({
          ...prev,
          completed: prev.completed + batchCompleted,
          failed: prev.failed + batchFailed,
          current: prev.current + batch.length
        }));

        // Update progress
        const progress = Math.round(((batchIndex + 1) / batches.length) * 100);
        setUploadProgress(progress);

        // Confirm batch uploads with backend
        try {
          await confirmUploads(batchResults);
        } catch (confirmError) {
          console.error('Error confirming batch:', confirmError);
          setErrors(prev => [...prev, `Failed to confirm batch ${batchIndex + 1}: ${confirmError.message}`]);
        }
      }

      // Collect errors
      const failedUploads = allResults.filter(r => !r.success);
      if (failedUploads.length > 0) {
        setErrors(prev => [...prev, `${failedUploads.length} files failed to upload`]);
      }

      // Final confirmation
      const finalResults = allResults.map(r => ({
        id: r.id,
        success: r.success,
        error: r.error
      }));

      await confirmUploads(finalResults);

      const successCount = allResults.filter(r => r.success).length;
      alert(`✅ Upload complete! ${successCount}/${files.length} photos uploaded to ${eventName}!`);

      if (successCount > 0) {
        setFiles([]);
        onClose?.();
      }

    } catch (error) {
      console.error(error);
      const errorMessage = error.response?.data?.message || error.message || "Upload failed";
      setErrors(prev => [...prev, errorMessage]);
      alert(`Upload failed: ${errorMessage}`);
    } finally {
      setLoading(false);
      setUploadProgress(0);
      setCurrentBatch(0);
      setTotalBatches(0);
    }
  }, [files, eventId, eventName, backendUrl, onClose]);

  const retryFailed = async () => {
    if (errors.length === 0) return;

    setIsRetrying(true);
    try {
      // Get current upload status
      const statusResponse = await axios.get(
        `${backendUrl}/api/upload/status/${eventId}`,
        { withCredentials: true }
      );

      // For now, just clear errors and allow re-upload
      setErrors([]);
      alert("Retry functionality - please re-select and upload files again");
    } catch (error) {
      console.error('Error getting status:', error);
    } finally {
      setIsRetrying(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-white dark:bg-gray-800 max-w-2xl w-full rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                Upload to: {eventName}
              </h2>
              <p className="text-sm text-gray-500 mt-1">
                {files.length} photo(s) selected • Max 1000 per session • Batch size: {BATCH_SIZE}
              </p>
              {totalBatches > 0 && (
                <p className="text-xs text-blue-600 mt-1">
                  Batch {currentBatch} of {totalBatches}
                </p>
              )}
            </div>
            <button
              onClick={onClose}
              disabled={loading}
              className="text-gray-500 hover:text-gray-700 p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-50"
            >
              ✕
            </button>
          </div>

          {/* Progress Bar */}
          {loading && (
            <div className="mt-4">
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className="bg-linear-to-r from-blue-500 to-indigo-500 h-3 rounded-full transition-all duration-300"
                  style={{ width: `${uploadProgress}%` }}
                />
              </div>
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>{uploadProgress}% complete</span>
                <span>{uploadStats.completed}/{uploadStats.total} uploaded</span>
              </div>
            </div>
          )}

          {/* Upload Stats */}
          {loading && (
            <div className="mt-3 grid grid-cols-3 gap-2 text-center">
              <div className="bg-green-50 dark:bg-green-900/20 p-2 rounded">
                <div className="text-lg font-bold text-green-600">{uploadStats.completed}</div>
                <div className="text-xs text-green-500">Completed</div>
              </div>
              <div className="bg-red-50 dark:bg-red-900/20 p-2 rounded">
                <div className="text-lg font-bold text-red-600">{uploadStats.failed}</div>
                <div className="text-xs text-red-500">Failed</div>
              </div>
              <div className="bg-blue-50 dark:bg-blue-900/20 p-2 rounded">
                <div className="text-lg font-bold text-blue-600">{uploadStats.current - uploadStats.completed - uploadStats.failed}</div>
                <div className="text-xs text-blue-500">In Progress</div>
              </div>
            </div>
          )}

          {/* Errors */}
          {errors.length > 0 && (
            <div className="mt-3 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-medium text-red-800 dark:text-red-200">Upload Errors:</h4>
                <button
                  onClick={retryFailed}
                  disabled={isRetrying}
                  className="text-xs bg-red-600 text-white px-2 py-1 rounded hover:bg-red-700 disabled:opacity-50"
                >
                  {isRetrying ? 'Retrying...' : 'Retry Failed'}
                </button>
              </div>
              <ul className="mt-2 text-xs text-red-700 dark:text-red-300 space-y-1">
                {errors.map((error, index) => (
                  <li key={index}>• {error}</li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Upload Area */}
        <div className="p-8 flex flex-col items-center justify-center">
          <label
            htmlFor="fileInput"
            className={`
              border-2 border-dashed rounded-xl w-full p-10 cursor-pointer
              flex flex-col items-center justify-center text-center
              border-indigo-300 dark:border-indigo-500
              hover:bg-indigo-50 dark:hover:bg-indigo-900/30
              transition-all
              ${loading ? 'opacity-50 cursor-not-allowed' : ''}
            `}
          >
            <svg className="w-12 h-12 text-indigo-400 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M3 16.5L7.5 12m0 0l3.75 3.75M7.5 12V3m9 9l3.75 3.75M16.5 12V3" />
            </svg>
            <p className="text-lg font-medium text-gray-700 dark:text-gray-300 mb-1">
              {files.length ? `${files.length} files selected` : 'Drag & Drop or Click'}
            </p>
            <p className="text-sm text-gray-500">
              {files.length ? 'Ready to upload' : '(up to 1000 photos, 50MB each)'}
            </p>
          </label>
          <input
            id="fileInput"
            type="file"
            multiple
            accept="image/*"
            className="hidden"
            onChange={handleFileChange}
            disabled={loading}
          />
        </div>

        {/* Buttons */}
        <div className="p-6 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900/50">
          <div className="flex gap-3 justify-end">
            <button
              onClick={onClose}
              disabled={loading}
              className="px-6 py-2 text-gray-700 font-medium rounded-xl hover:bg-gray-200 dark:hover:bg-gray-700 disabled:opacity-50 flex-1"
            >
              Cancel
            </button>
            <button
              onClick={uploadToR2}
              disabled={loading || !files.length}
              className="
                flex-1 px-6 py-2 bg-indigo-500 hover:bg-indigo-600 text-white font-semibold rounded-xl
                shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all
                disabled:bg-indigo-400 disabled:cursor-not-allowed
              "
            >
              {loading ? `Uploading... (${uploadProgress}%)` : `Upload ${files.length} Photo${files.length !== 1 ? 's' : ''}`}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UploadPhotos;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      {/* ✅ Compact: max-w-md (400px) instead of max-w-4xl */}
      <div className="bg-white dark:bg-gray-800 max-w-md w-full rounded-2xl shadow-2xl overflow-hidden max-h-[70vh]">
        {/* Header */}
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">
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
          
          {loading && (
            <div className="mt-4">
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-indigo-500 h-2 rounded-full transition-all"
                  style={{ width: `${uploadProgress}%` }}
                />
              </div>
              <p className="text-xs text-gray-500 mt-1">{uploadProgress}%</p>
            </div>
          )}
        </div>

        {/* ✅ Compact Upload Area - No previews, just file count */}
        <div className="p-8 flex flex-col items-center justify-center">
          <label
            htmlFor="fileInput"
            className="
              border-2 border-dashed rounded-xl w-full p-10 cursor-pointer
              flex flex-col items-center justify-center text-center
              border-indigo-300 dark:border-indigo-500
              hover:bg-indigo-50 dark:hover:bg-indigo-900/30
              transition-all
            "
          >
            <svg className="w-12 h-12 text-indigo-400 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M3 16.5L7.5 12m0 0l3.75 3.75M7.5 12V3m9 9l3.75 3.75M16.5 12V3" />
            </svg>
            <p className="text-lg font-medium text-gray-700 dark:text-gray-300 mb-1">
              {files.length ? `${files.length} files selected` : 'Drag & Drop or Click'}
            </p>
            <p className="text-sm text-gray-500">
              {files.length ? 'Ready to upload' : '(up to 50 photos)'}
            </p>
          </label>
          <input
            id="fileInput"
            type="file"
            multiple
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
              className="px-6 py-2 text-gray-700 font-medium rounded-xl hover:bg-gray-200 dark:hover:bg-gray-700 disabled:opacity-50 flex-1"
            >
              Cancel
            </button>
            <button
              onClick={uploadToServer}
              disabled={loading || !files.length}
              className="
                flex-1 px-6 py-2 bg-indigo-500 hover:bg-indigo-600 text-white font-semibold rounded-xl 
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
