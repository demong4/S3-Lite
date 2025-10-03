const express = require("express");
const app = express();
const cors = require("cors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const mongoose = require("mongoose");
const multer = require("multer");
const minio = require("minio");
require("dotenv").config();

// Models
const User = require("./models/Users");
const File = require("./models/File");

// Middleware
app.use(cors({
  origin: "http://localhost:5173",
  methods: ["GET", "POST", "DELETE"],
  credentials: true
}));
app.use(express.json());

// ===== MongoDB Connection =====
mongoose.connect("mongodb://localhost:27017/s3lite", {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => console.log("Connected to MongoDB"))
  .catch(e => console.error("Error connecting MongoDB => ", e));

// ===== MinIO Client =====
const minioClient = new minio.Client({
  endPoint: "localhost",
  port: 9000,
  useSSL: false,
  accessKey: "admin",
  secretKey: "password"
});

const bucket = "files";
minioClient.bucketExists(bucket, (err, exists) => {
  if (err) console.log("Error checking bucket =>", err);
  if (!exists) {
    minioClient.makeBucket(bucket, "us-east-1", err => {
      if (err) console.log("Error creating bucket =>", err);
      else console.log("Bucket created successfully");
    });
  } else {
    console.log("Bucket already exists");
  }
});

// ===== Auth Middleware =====
function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ error: "No token" });

  const token = authHeader.split(" ")[1];
  jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
    if (err) return res.status(401).json({ error: "Invalid token" });
    req.user = decoded; // ✅ fixed
    next();
  });
}

// ===== Auth Routes =====
app.post("/signup", async (req, res) => {
  const { username, password } = req.body;
  const hashed = await bcrypt.hash(password, 10);

  try {
    const user = new User({ username, password: hashed });
    await user.save(); // ✅ fixed
    res.json({ message: "User created successfully" });
  } catch (err) {
    return res.status(400).json({ error: "User already exists", details: err });
  }
});

app.post("/login", async (req, res) => {
  const { username, password } = req.body;
  const user = await User.findOne({ username });

  if (!user) return res.status(400).json({ error: "User not found" });

  const valid = await bcrypt.compare(password, user.password);
  if (!valid) return res.status(400).json({ error: "Invalid credentials" });

  const token = jwt.sign(
    { id: user._id, username: user.username },
    process.env.JWT_SECRET,
    { expiresIn: "1h" }
  );

  res.json({ token });
});

// ===== File Routes =====
const upload = multer({ storage: multer.memoryStorage() });

app.post("/upload", authMiddleware, upload.single("file"), (req, res) => {
  const file = req.file;
  if (!file) return res.status(400).send("No file uploaded");

  const fname = `${Date.now()}_${file.originalname}`;

  minioClient.putObject(bucket, fname, file.buffer, async (err, objInfo) => {
    if (err) {
      console.error("Error uploading file =>", err);
      return res.status(500).send("Upload failed");
    }

    const fileDoc = new File({
      fileName: file.originalname,
      storedName: fname,
      size: file.size,
      etag: objInfo.etag,
      user: req.user.id // ✅ linked to logged-in user
    });

    await fileDoc.save();
    res.json({ message: "File uploaded successfully", fname });
  });
});

app.get("/files", authMiddleware, async (req, res) => {
  try {
    const files = await File.find({ user: req.user.id }).sort({ uploadedAt: -1 });
    res.json({ files });
  } catch (err) {
    console.error("Error fetching files =>", err);
    res.status(500).send("Failed to list files");
  }
});

app.get("/download/:id", authMiddleware, async (req, res) => {
  try {
    const fileDoc = await File.findOne({ _id: req.params.id, user: req.user.id });
    if (!fileDoc) return res.status(404).send("File not found");

    minioClient.getObject(bucket, fileDoc.storedName, (err, datastream) => {
      if (err) {
        console.error("Error downloading =>", err);
        return res.status(400).send("File not found in storage");
      }

      res.setHeader("Content-Disposition", `attachment; filename="${fileDoc.fileName}"`);
      datastream.pipe(res);
    });
  } catch (err) {
    console.error("Download error =>", err);
    res.status(500).send("Server error");
  }
});

app.delete("/files/:id", authMiddleware, async (req, res) => {
  try {
    const file = await File.findOne({ _id: req.params.id, user: req.user.id });
    if (!file) return res.status(404).json({ error: "File not found in DB" });

    minioClient.removeObject(bucket, file.storedName, async (err) => {
      if (err) {
        console.error("Error deleting in MinIO =>", err);
        return res.status(500).json({ error: "Failed to delete from MinIO" });
      }

      await File.findByIdAndDelete(file._id);
      res.json({ message: "File successfully deleted" });
    });
  } catch (err) {
    console.error("Delete route error =>", err);
    res.status(500).json({ error: "Failed to delete file" });
  }
});

app.get("/", (req, res) => res.send("Server is running"));

app.listen(5000, () => console.log("Server is running at port 5000"));
