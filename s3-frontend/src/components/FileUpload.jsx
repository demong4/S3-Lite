// src/components/FileUpload.jsx
import { useState, useRef } from "react";
import { uploadFile } from "../api";
import toast from "react-hot-toast";

function FileUpload({ onUpload }) {
  const [dragOver, setDragOver] = useState(false);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef(null);

  const handleFiles = async (files) => {
    if (!files || files.length === 0) return;

    setLoading(true);
    try {
      for (let i = 0; i < files.length; i++) {
        await uploadFile(files[i]);
      }
      toast.success("File(s) uploaded successfully");
      onUpload();
    } catch {
      toast.error("File upload failed");
    } finally {
      setLoading(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    handleFiles(e.dataTransfer.files);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = () => setDragOver(false);

  const handleClick = () => inputRef.current.click();

  return (
    <div
      className={`border-2 border-dashed rounded-2xl p-8 text-center transition-colors cursor-pointer
        ${dragOver ? "border-gray-400 bg-gray-700" : "border-gray-600 bg-gray-900 hover:border-gray-500 hover:bg-gray-800"}`}
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onClick={handleClick}
    >
      <input
        ref={inputRef}
        type="file"
        className="hidden"
        onChange={(e) => handleFiles(e.target.files)}
      />
      <p className="text-gray-300 font-medium mb-2">
        {loading ? "Uploading..." : "Drag & drop your files here"}
      </p>
      <p className="text-gray-500 text-sm">
        or click to select files
      </p>
    </div>
  );
}

export default FileUpload;
