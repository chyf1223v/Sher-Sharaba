const multer = require("multer");
const path = require("path");
const fs = require("fs").promises;

const baseUploadDir = path.join(__dirname, "../../Uploads/media");

const ensureBaseDir = async () => {
  try {
    await fs.mkdir(baseUploadDir, { recursive: true });
    console.log("Base upload directory ensured:", baseUploadDir);
  } catch (error) {
    console.error("Error creating base upload directory:", error.message);
  }
};
ensureBaseDir();

const storage = multer.diskStorage({
  destination: async (req, file, cb) => {
    try {
      const folderPath = req.body.folder || "";
      const sanitizedFolderPath = path.join(baseUploadDir, path.normalize(folderPath));

      if (!sanitizedFolderPath.startsWith(baseUploadDir)) {
        return cb(new Error("Invalid folder path. Security risk detected."));
      }

      await fs.mkdir(sanitizedFolderPath, { recursive: true });
      console.log("Upload destination folder:", sanitizedFolderPath);

      cb(null, sanitizedFolderPath);
    } catch (error) {
      console.error("Error creating upload folder:", error.message);
      cb(new Error("Error creating upload folder."));
    }
  },
  filename: (req, file, cb) => {
    const uniqueFileName = `${Date.now()}-${file.originalname}`;
    console.log("Generated filename:", uniqueFileName);
    cb(null, uniqueFileName);
  }
});

const fileFilter = (req, file, cb) => {
  const allowedExtensions = /\.(jpeg|jpg|png|gif|pdf|doc|docx|xls|xlsx|mp4|mp3|txt)$/i;
  const allowedMimeTypes = [
    "image/jpeg", "image/jpg", "image/png", "image/gif",
    "application/pdf",
    "application/msword", "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    "application/vnd.ms-excel", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    "video/mp4",
    "audio/mpeg", "audio/mp3",
    "text/plain"
  ];

  const isMimeTypeValid = allowedMimeTypes.includes(file.mimetype);
  const isExtensionValid = allowedExtensions.test(path.extname(file.originalname).toLowerCase());

  if (isMimeTypeValid && isExtensionValid) {
    return cb(null, true);
  }

  cb(new Error("Invalid file type. Allowed types: images, audio, video, and documents."));
};


const upload = multer({
  storage,
  limits: {
    fileSize: 100 * 1024 * 1024 // 100 MB
  },
  fileFilter
});


module.exports = upload;
