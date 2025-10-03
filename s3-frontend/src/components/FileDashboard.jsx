// src/components/FileDashboard.jsx
import { useEffect, useState } from "react";
import FileUpload from "./FileUpload";
import { getFiles, downloadFile, deleteFile } from "../api";
import toast from "react-hot-toast";

function FileDashboard({ onLogout }) {
  const [files, setFiles] = useState([]);

  useEffect(() => {
    fetchFiles();
  }, []);

  const fetchFiles = async () => {
    try {
      const res = await getFiles();
      setFiles(res.data.files || []);
    } catch {
      toast.error("Failed to fetch files");
      setFiles([]);
    }
  };

  const handleDownload = (file) => downloadFile(file._id, file.fileName);

  const handleDelete = async (id) => {
    try {
      await deleteFile(id);
      toast.success("File deleted");
      setFiles(files.filter((f) => f._id !== id));
    } catch {
      toast.error("Failed to delete file");
    }
  };

  return (
    <div className="flex flex-col w-full max-w-4xl mx-auto p-6 gap-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-100">My Files</h1>
        <button
          onClick={onLogout}
          className="bg-gray-700 hover:bg-gray-600 text-gray-100 font-semibold px-4 py-2 rounded-lg transition"
        >
          Logout
        </button>
      </div>

      {/* Upload Section */}
      <div className="bg-gray-900 p-6 rounded-2xl shadow border border-gray-700">
        <h2 className="text-xl font-semibold text-gray-100 mb-4">Upload New File</h2>
        <FileUpload onUpload={fetchFiles} />
      </div>

      {/* File List Section */}
      <div className="bg-gray-900 p-6 rounded-2xl shadow border border-gray-700">
        <h2 className="text-xl font-semibold text-gray-100 mb-4">Uploaded Files</h2>
        {files.length === 0 ? (
          <p className="text-gray-400">No files uploaded yet.</p>
        ) : (
          <ul className="space-y-3">
            {files.map((file) => (
              <li
                key={file._id}
                className="flex justify-between items-center p-4 bg-gray-800 hover:bg-gray-700 rounded-lg transition"
              >
                <span className="text-gray-100 font-medium">{file.fileName}</span>
                <div className="flex space-x-2">
                  <button
                    onClick={() => handleDownload(file)}
                    className="bg-gray-700 hover:bg-gray-600 text-gray-100 px-3 py-1 rounded-lg transition"
                  >
                    Download
                  </button>
                  <button
                    onClick={() => handleDelete(file._id)}
                    className="bg-red-600 hover:bg-red-500 text-white px-3 py-1 rounded-lg transition"
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default FileDashboard;
