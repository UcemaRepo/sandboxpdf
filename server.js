
import express from "express";
import multer from "multer";
import fs from "fs";
import cors from "cors";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());

const uploadDir = "uploads";

if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir);
}

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadDir);
  },
  filename: function (req, file, cb) {
    const uniqueName = Date.now() + "_" + file.originalname;
    cb(null, uniqueName);
  }
});

const upload = multer({ storage });

// Upload endpoint
app.post("/api/upload", upload.single("pdf"), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: "No file uploaded" });
  }

  res.json({
    message: "Archivo recibido correctamente",
    filename: req.file.filename
  });
});

// List uploaded files
app.get("/api/files", (req, res) => {
  fs.readdir(uploadDir, (err, files) => {
    if (err) {
      return res.status(500).json({ error: "Error leyendo archivos" });
    }
    res.json(files);
  });
});

// Serve uploaded files
app.use("/uploads", express.static("uploads"));

app.get("/", (req, res) => {
  res.send("Sandbox Storage Service funcionando correctamente.");
});

app.listen(PORT, () => {
  console.log("Sandbox storage running on port", PORT);
});
