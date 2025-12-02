import React, { useState } from "react";
import axios from "axios";

const UploadPhotos = () => {
  const [selectedImages, setSelectedImages] = useState([]);
  const [uploadedUrls, setUploadedUrls] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleImageSelect = (e) => {
    setSelectedImages([...e.target.files]);
  };

  const uploadToCloudflare = async () => {
    setLoading(true);
    const uploaded = [];

    for (const image of selectedImages) {
      const formData = new FormData();
      formData.append("file", image);

      try {
        const res = await axios.post(
          `https://api.cloudflare.com/client/v4/accounts/${import.meta.env.VITE_CF_ACCOUNT_ID}/images/v1`,
          formData,
          {
            headers: {
              Authorization: `Bearer ${import.meta.env.VITE_CF_IMAGES_API_KEY}`,
            },
          }
        );

        if (res.data.success) {
          uploaded.push(res.data.result.variants[0]); // public image URL
        }
      } catch (err) {
        console.error("Error uploading:", err);
      }
    }

    setUploadedUrls(uploaded);
    setLoading(false);
  };

  return (
    <div className="p-4 bg-gray-900 text-white rounded-xl shadow-lg w-full max-w-xl mx-auto">
      <h2 className="text-xl font-semibold mb-3">Upload Photos</h2>

      <input
        type="file"
        accept="image/*"
        multiple
        onChange={handleImageSelect}
        className="mb-3 border rounded p-2 w-full"
      />

      <button
        onClick={uploadToCloudflare}
        disabled={loading || selectedImages.length === 0}
        className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded text-white"
      >
        {loading ? "Uploading..." : "Upload Images"}
      </button>

      {/* Show uploaded URLs */}
      {uploadedUrls.length > 0 && (
        <div className="mt-4">
          <h3 className="font-semibold">Uploaded Images:</h3>
          <div className="grid grid-cols-2 gap-3 mt-2">
            {uploadedUrls.map((url, index) => (
              <img
                key={index}
                src={url}
                alt="Uploaded"
                className="rounded-lg shadow border"
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default UploadPhotos;
