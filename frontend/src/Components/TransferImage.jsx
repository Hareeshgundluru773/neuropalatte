
import React, { useState } from "react";
import axios from "axios";

const TransferImage = () => {
  const [contentImage, setContentImage] = useState(null);
  const [styleImage, setStyleImage] = useState(null);
  const [stylizedImage, setStylizedImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleUpload = async (e) => {
    e.preventDefault();

    if (!contentImage || !styleImage) {
      setError("Please upload both content and style images.");
      return;
    }

    const formData = new FormData();
    formData.append("content_image", contentImage);
    formData.append("style_image", styleImage);

    try {
      setLoading(true);
      setError("");
      setStylizedImage(null);

      const response = await axios.post(
        "http://127.0.0.1:5000/blend",
        formData,
        {
          responseType: "blob",
        }
      );

      const imageUrl = URL.createObjectURL(response.data);
      setStylizedImage(imageUrl);

    } catch (err) {
      console.error("Style transfer error:", err);

      let errorMessage = "Unknown backend error";

      if (err.response?.data instanceof Blob) {
        errorMessage = await err.response.data.text();
      } else if (err.response?.data) {
        errorMessage = JSON.stringify(err.response.data);
      } else {
        errorMessage = err.message;
      }

      console.error("Backend error details:", errorMessage);
      setError(errorMessage);

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-800 text-white flex flex-col items-center p-6">

      <h1 className="text-4xl font-extrabold mb-8 text-center">
        Neural Style Transfer
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-7xl">

        {/* Content Image */}
        <div className="flex flex-col items-center">
          <h2 className="text-xl font-semibold mb-4">
            Content Image
          </h2>

          <div className="flex items-center justify-center bg-gray-700 rounded-lg border-2 border-gray-600 w-full min-h-48">
            {contentImage ? (
              <img
                src={URL.createObjectURL(contentImage)}
                alt="Content"
                className="max-h-72 w-full object-contain rounded-lg"
              />
            ) : (
              <div className="text-sm text-gray-300 p-4">
                Upload an image
              </div>
            )}
          </div>

          <label className="mt-4 px-4 py-2 text-sm font-medium bg-purple-500 rounded-lg cursor-pointer hover:bg-purple-600">
            Upload Content Image

            <input
              type="file"
              accept="image/*"
              onChange={(e) =>
                setContentImage(e.target.files[0])
              }
              className="hidden"
            />
          </label>
        </div>

        {/* Style Image */}
        <div className="flex flex-col items-center">
          <h2 className="text-xl font-semibold mb-4">
            Style Image
          </h2>

          <div className="flex items-center justify-center bg-gray-700 rounded-lg border-2 border-gray-600 w-full min-h-48">
            {styleImage ? (
              <img
                src={URL.createObjectURL(styleImage)}
                alt="Style"
                className="max-h-72 w-full object-contain rounded-lg"
              />
            ) : (
              <div className="text-sm text-gray-300 p-4">
                Upload an image
              </div>
            )}
          </div>

          <label className="mt-4 px-4 py-2 text-sm font-medium bg-red-500 rounded-lg cursor-pointer hover:bg-red-600">
            Upload Style Image

            <input
              type="file"
              accept="image/*"
              onChange={(e) =>
                setStyleImage(e.target.files[0])
              }
              className="hidden"
            />
          </label>
        </div>

        {/* Generated Image */}
        <div className="flex flex-col items-center">
          <h2 className="text-xl font-semibold mb-4">
            Stylized Image
          </h2>

          <div className="flex items-center justify-center bg-gray-700 rounded-lg border-2 border-gray-600 w-full min-h-48">
            {stylizedImage ? (
              <img
                src={stylizedImage}
                alt="Stylized Result"
                className="max-h-72 w-full object-contain rounded-lg"
              />
            ) : (
              <div className="text-sm text-gray-300 p-4">
                Result will appear here
              </div>
            )}
          </div>
        </div>

      </div>

      {/* Start Styling Button */}
      <button
        type="button"
        onClick={handleUpload}
        disabled={loading}
        className="mt-8 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow-lg transition disabled:opacity-50"
      >
        {loading ? "Styling..." : "Start Styling"}
      </button>

      {/* Error Message */}
      {error && (
        <p className="mt-4 text-red-400">
          {error}
        </p>
      )}

      {/* Download Result */}
      {stylizedImage && (
        <a
          href={stylizedImage}
          download="stylized_image.png"
          className="mt-4 text-blue-400 underline"
        >
          Download Stylized Image
        </a>
      )}

    </div>
  );
};

export default TransferImage;
