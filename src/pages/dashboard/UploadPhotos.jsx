import { useState, useEffect, useCallback } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useAppContext } from "../../context/AppContext";

const UploadPhotos = ({ eventId, eventName, onClose }) => {
  const { backendUrl } = useAppContext();

  // State
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [errors, setErrors] = useState([]);
  const [currentBatch, setCurrentBatch] = useState(0);
  const [totalBatches, setTotalBatches] = useState(0);
  const [uploadStats, setUploadStats] = useState({ total: 0, completed: 0, failed: 0 });

  const BATCH_SIZE = 50;
  const MAX_RETRIES = 3;
  const RETRY_DELAY = 1000;

  useEffect(() => {
    console.log("UploadPhotos mounted", { eventId, eventName });
    if (!eventId) {
      toast.error("Event ID missing");
      onClose?.();
    }
  }, [eventId, eventName, onClose]);

  // Handle file selection
  const handleFileChange = (e) => {
    const selected = Array.from(e.target.files);
    console.log("Selected files:", selected);

    if (!selected.length) return;

    if (selected.length > 1000) {
      toast.error("Maximum 1000 photos allowed");
      e.target.value = "";
      return;
    }

    const invalidFiles = selected.filter(f => !f.type.startsWith("image/"));
    if (invalidFiles.length) {
      toast.error(`Invalid file types: ${invalidFiles.map(f => f.name).join(", ")}`);
      e.target.value = "";
      return;
    }

    const oversized = selected.filter(f => f.size > 50 * 1024 * 1024);
    if (oversized.length) {
      toast.error(`Files too large: ${oversized.map(f => f.name).join(", ")}`);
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
        method: "PUT",
        body: fileData.file,
        headers: { "Content-Type": fileData.file.type }
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      return { success: true, id: fileData.id };
    } catch (err) {
      if (retryCount < MAX_RETRIES) {
        await sleep(RETRY_DELAY * (retryCount + 1));
        return uploadFileToR2(fileData, retryCount + 1);
      }
      return { success: false, id: fileData.id, error: err.message };
    }
  };

  const uploadBatch = async (batchFiles) => {
    const results = await Promise.allSettled(batchFiles.map(f => uploadFileToR2(f)));
    return results.map((res, i) => ({
      id: batchFiles[i].id,
      success: res.status === "fulfilled" ? res.value.success : false,
      error: res.status === "rejected" ? res.reason : res.value.error
    }));
  };

  const confirmUploads = async (uploadResults) => {
    try {
      const res = await axios.post(`${backendUrl}/api/upload/confirm`, { uploadResults }, { withCredentials: true });
      return res.data;
    } catch (err) {
      console.error("Confirm uploads error:", err);
      throw err;
    }
  };

  const uploadToR2 = useCallback(async () => {
    if (!files.length) {
      toast.error("Please select photos");
      return;
    }

    try {
      setLoading(true);
      setUploadProgress(0);
      setCurrentBatch(0);
      setTotalBatches(0);
      setUploadStats({ total: files.length, completed: 0, failed: 0 });
      setErrors([]);

      const fileMap = new Map(files.map(f => [f.name, f]));
      const fileData = files.map(f => ({ name: f.name, size: f.size, type: f.type }));

      console.log("Requesting signed URLs from backend...");
      const urlRes = await axios.post(`${backendUrl}/api/upload/generate-urls`, { eventId, files: fileData }, { withCredentials: true });

      if (!urlRes.data.success) throw new Error(urlRes.data.message);

      const { uploadUrls } = urlRes.data.data;
      console.log("Received signed URLs:", uploadUrls.length);

      // Split into batches
      const batches = [];
      for (let i = 0; i < uploadUrls.length; i += BATCH_SIZE) batches.push(uploadUrls.slice(i, i + BATCH_SIZE));
      setTotalBatches(batches.length);

      const allResults = [];

      for (let i = 0; i < batches.length; i++) {
        setCurrentBatch(i + 1);
        const batch = batches[i].map(urlData => ({ ...urlData, file: fileMap.get(urlData.originalName || urlData.key.split("/").pop().split("_").slice(2).join("_")) }));
        const batchResults = await uploadBatch(batch);
        allResults.push(...batchResults);

        const completed = batchResults.filter(r => r.success).length;
        const failed = batchResults.filter(r => !r.success).length;

        setUploadStats(prev => ({
          ...prev,
          completed: prev.completed + completed,
          failed: prev.failed + failed
        }));

        setUploadProgress(Math.round(((i + 1) / batches.length) * 100));

        try { await confirmUploads(batchResults); } catch (err) { console.error("Batch confirm failed:", err); }
      }

      const successCount = allResults.filter(r => r.success).length;
      toast.success(`Upload complete! ${successCount}/${files.length} photos uploaded.`);
      setFiles([]);
      onClose?.();

    } catch (err) {
      console.error("Upload error:", err);
      const errorMessage = err.response?.data?.message || err.message || "Upload failed";
      toast.error(errorMessage);
      setErrors(prev => [...prev, errorMessage]);
    } finally {
      setLoading(false);
      setUploadProgress(0);
      setCurrentBatch(0);
      setTotalBatches(0);
    }
  }, [files, eventId, backendUrl, onClose]);

  return  (
  <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
    <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl max-w-2xl w-full overflow-hidden">

      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b dark:border-gray-700">
        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            Upload Photos
          </h2>
          <p className="text-sm text-gray-500">{eventName}</p>
        </div>
        <button
          onClick={onClose}
          disabled={loading}
          className="text-gray-400 hover:text-gray-700 dark:hover:text-white text-xl"
        >
          ✕
        </button>
      </div>

      {/* Body */}
      <div className="p-6 space-y-6">

        {/* Dropzone */}
        <label
          htmlFor="fileInput"
          className={`flex flex-col items-center justify-center border-2 border-dashed rounded-xl p-10 text-center transition
            ${loading
              ? "opacity-50 cursor-not-allowed"
              : "cursor-pointer hover:border-indigo-500 hover:bg-indigo-50 dark:hover:bg-indigo-900/20"
            }`}
        >
          <div className="text-4xl mb-3">📸</div>
          <p className="font-medium text-gray-700 dark:text-gray-300">
            {files.length
              ? `${files.length} photo(s) selected`
              : "Drag & drop photos here or click to browse"}
          </p>
          <p className="text-sm text-gray-400 mt-1">
            JPG, PNG, WEBP • Max 50MB • Up to 1000 photos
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

        {/* Progress */}
        {loading && (
          <div className="space-y-3">
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
              <div
                className="bg-indigo-500 h-3 rounded-full transition-all"
                style={{ width: `${uploadProgress}%` }}
              />
            </div>

            <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400">
              <span>Batch {currentBatch} / {totalBatches}</span>
              <span>{uploadProgress}%</span>
            </div>

            <div className="text-xs text-gray-500">
              Uploaded: {uploadStats.completed} • Failed: {uploadStats.failed}
            </div>
          </div>
        )}

        {/* Errors */}
        {errors.length > 0 && (
          <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl p-4">
            <h4 className="font-semibold mb-2">Upload Errors</h4>
            <ul className="list-disc list-inside space-y-1 text-sm">
              {errors.map((err, i) => (
                <li key={i}>{err}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="flex justify-end gap-3 px-6 py-4 border-t dark:border-gray-700 bg-gray-50 dark:bg-gray-800">
        <button
          onClick={onClose}
          disabled={loading}
          className="px-6 py-2 rounded-xl bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600"
        >
          Cancel
        </button>
        <button
          onClick={uploadToR2}
          disabled={loading || !files.length}
          className="px-6 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white disabled:opacity-50"
        >
          {loading ? "Uploading..." : "Upload Photos"}
        </button>
      </div>
    </div>
  </div>
);
};

export default UploadPhotos;
