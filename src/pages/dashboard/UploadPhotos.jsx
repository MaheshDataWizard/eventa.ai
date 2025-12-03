import { useState } from "react";
import axios from "axios";

const UploadPhotos = () => {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e) => {
    const f = e.target.files[0];
    if (!f) return;

    setFile(f);
    setPreview(URL.createObjectURL(f));
  };

  const uploadToServer = async () => {
    if (!file) return alert("Please select a file");

    try {
      setLoading(true);
      const formData = new FormData();
      formData.append("images", file); 
      const res = await axios.post(
        "http://localhost:5000/api/upload",
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
      );

      alert(`✅ Uploaded! ${res.data.count || 1} image(s) to R2`);
      // Reset form
      setFile(null);
      setPreview("");
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || "Upload failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen p-6 bg-gray-100 dark:bg-gray-900 transition-all">
      <div className="max-w-xl mx-auto bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-md">
        {/* Title */}
        <h1 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
          Upload Photos
        </h1>

        {/* File Upload Box */}
        <label
          htmlFor="fileInput"
          className="
            border-2 border-dashed rounded-xl w-full p-8 cursor-pointer
            flex flex-col items-center justify-center
            border-indigo-300 dark:border-indigo-500
            hover:bg-indigo-50 dark:hover:bg-indigo-900/30
            transition-all
          "
        >
          {preview ? (
            <img
              src={preview}
              alt="preview"
              className="w-48 h-48 object-cover rounded-xl shadow"
            />
          ) : (
            <>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-12 h-12 text-indigo-400 dark:text-indigo-300"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M3 16.5L7.5 12m0 0l3.75 3.75M7.5 12V3m9 9l3.75 3.75M16.5 12V3"
                />
              </svg>

              <p className="mt-3 text-gray-700 dark:text-gray-300">
                Drag & Drop or Click to Upload
              </p>
            </>
          )}
        </label>

        <input
          type="file"
          id="fileInput"
          className="hidden"
          accept="image/*"
          onChange={handleFileChange}
        />

        {/* Upload Button */}
        <button
          onClick={uploadToServer}
          disabled={loading}
          className="
            mt-6 w-full py-2 rounded-lg text-white
            bg-indigo-600 hover:bg-indigo-700
            disabled:bg-indigo-400
            transition-all
          "
        >
          {loading ? "Uploading..." : "Upload Image"}
        </button>
      </div>
    </div>
  );
};

export default UploadPhotos;
