# S3 Lite

A lightweight, cloud-inspired object storage application built to mimic the core functionality of Amazon S3. S3 Lite provides secure user authentication, file upload/download capabilities, and an intuitive dashboard for managing stored files through a modern web interface.

## Preview

<!-- Add screenshots/GIFs here -->

<p align="center">
  <img src="docs/dashboard.png" width="800" alt="Dashboard">
</p>

---

## Features

### Authentication
- Secure user registration and login
- Token-based authentication using JWT
- Protected routes and authenticated API access

### File Management
- Upload files securely
- Download stored files
- Delete files
- View all uploaded files from a centralized dashboard

### Dashboard
- Google Drive-inspired interface
- Clean and responsive UI
- Dark theme for improved usability

### User Experience
- Real-time toast notifications
- Responsive layout for desktop and mobile
- Loading indicators for asynchronous operations

---

## Tech Stack

### Frontend
- React.js (React 19)
- Vite
- Tailwind CSS (v4)
- React Router DOM
- Axios
- React Hot Toast

### Backend
- Node.js
- Express.js (v5)
- JWT Authentication
- Multer (File Uploads)
- MinIO Client (Object Storage)

### Database & Storage
- MongoDB & Mongoose
- MinIO Object Storage

---

## Project Structure

```
S3-Lite
├── s3-frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── FileDashboard.jsx
│   │   │   ├── FileUpload.jsx
│   │   │   ├── Login.jsx
│   │   │   └── Signup.jsx
│   │   ├── api.js
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
├── s3-backend/
│   ├── models/
│   │   ├── File.js
│   │   └── Users.js
│   ├── tests/
│   ├── server.js
│   ├── .env
│   └── package.json
│
└── readme.md
```

---

## Getting Started

### Clone the repository

```bash
git clone https://github.com/demong4/S3-Lite.git
cd S3-Lite
```

### Install dependencies

Frontend:

```bash
cd s3-frontend
npm install
```

Backend:

```bash
cd s3-backend
npm install
```

---

## Environment Variables

Create a `.env` file inside the `s3-backend` directory:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/s3lite
JWT_SECRET=supersecret
MINIO_ADMIN=admin
MINIO_PASS=password
```

---

## Run the Application

Backend:

```bash
cd s3-backend
node server.js
```

Frontend:

```bash
cd s3-frontend
npm run dev
```

---

## API Endpoints

### Authentication

| Method | Endpoint | Description |
|---------|----------|-------------|
| POST | `/api/auth/signup` | Register a new user |
| POST | `/api/auth/login` | Login |

### Files

| Method | Endpoint | Description |
|---------|----------|-------------|
| GET | `/api/files` | List uploaded files |
| POST | `/api/files/upload` | Upload file |
| GET | `/api/files/:id` | Download file |
| DELETE | `/api/files/:id` | Delete file |

---

## Highlights

- JWT-based Authentication
- RESTful API Design
- Responsive React Frontend
- Secure File Uploads
- Modern Dashboard UI
- MongoDB Integration
- Component-based Architecture

---

## Future Improvements

- AWS S3 Integration
- Folder Support
- File Sharing via Public Links
- Drag-and-Drop Uploads
- File Search & Filtering
- Storage Usage Analytics
- Multi-file Upload
- File Versioning

---

## Screenshots

### Login

> Add screenshot here

### Dashboard

> Add screenshot here

### Upload

> Add screenshot here

---

## License

This project is licensed under the MIT License.

---

## Author

**Ganesh R Halembre**

- GitHub: https://github.com/demong4
- LinkedIn: https://linkedin.com/in/ganesh-r-halembre