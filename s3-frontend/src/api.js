// src/api.js
import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:5000",
});

api.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");

    if(token){
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
})

// Upload file
export const uploadFile = (file) => {
    const formData = new FormData();
    formData.append("file", file);
    return api.post("/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
    });
};

// Get all files
export const getFiles = () => {
    return api.get("/files");
};

// Download file
export const downloadFile = (id, fileName) => {
    return api.get(`/download/${id}`, { responseType: "blob" })
        .then((res) => {
            const url = window.URL.createObjectURL(new Blob([res.data]));
            const link = document.createElement("a");
            link.href = url;
            link.setAttribute("download", fileName);
            document.body.appendChild(link);
            link.click();
            link.remove();
        });
};

// Delete file
export const deleteFile = (id) => {
    return api.delete(`/files/${id}`);
};

export default api;
