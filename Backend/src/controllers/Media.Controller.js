const fs = require("fs");
const path = require("path");
const bcrypt = require("bcryptjs");
// const jwt = require("jsonwebtoken");

// const AuthUser =  require("../models/Authentication.js");

const baseUploadDir = path.join(__dirname, "../../Uploads/media");
const defaultFolders = ["magazine", "article", "writers"];

// Ensure default folders exist
const ensureDefaultFolders = () => {
  defaultFolders.forEach((folder) => {
    const folderPath = path.join(baseUploadDir, folder);
    if (!fs.existsSync(folderPath)) {
      fs.mkdirSync(folderPath, { recursive: true });
    }
  });
};
ensureDefaultFolders();

const listFilesAndFolders = (req, res) => {
  try {
    const folder = req.query.folder || "";
    const currentPath = path.join(baseUploadDir, folder);

    if (!fs.existsSync(currentPath)) {
      return res.status(404).json({ message: "Folder not found" });
    }

    fs.readdir(currentPath, (err, items) => {
      if (err) {
        return res.status(500).json({ message: "Error reading directory" });
      }

      const results = items
        .map((item) => {
          const itemPath = path.join(currentPath, item);
          try {
            if (fs.existsSync(itemPath)) {
              return {
                name: item,
                isDirectory: fs.statSync(itemPath).isDirectory(),
                path: folder ? `${folder}/${item}` : item, // ✅ FIXED TEMPLATE STRING
              };
            }
          } catch (error) {
            console.error(`Error accessing ${itemPath}:`, error.message); // ✅ FIXED STRING
            return null;
          }
        })
        .filter(Boolean);

      res.json(results);
    });
  } catch (error) {
    console.error("Server Error:", error.message);
    res
      .status(500)
      .json({ message: "Unexpected server error", error: error.message });
  }
};

const createFolder = (req, res) => {
  try {
    const { folderName, parentFolder } = req.body;

    if (!folderName || typeof folderName !== "string") {
      return res.status(400).json({ message: "Valid folder name is required" });
    }

    const newFolderPath = parentFolder
      ? path.join(baseUploadDir, parentFolder, folderName)
      : path.join(baseUploadDir, folderName);

    if (fs.existsSync(newFolderPath)) {
      return res.status(400).json({ message: "Folder already exists" });
    }

    fs.mkdirSync(newFolderPath, { recursive: true });
    res.json({ message: "Folder created successfully", folderName });
  } catch (error) {
    console.error("Error creating folder:", error.message);
    res
      .status(500)
      .json({ message: "Error creating folder", error: error.message });
  }
};

const renameFolder = (req, res) => {
  try {
    const { oldFolderName, newFolderName, parentFolder } = req.body;

    if (
      !oldFolderName ||
      !newFolderName ||
      typeof oldFolderName !== "string" ||
      typeof newFolderName !== "string"
    ) {
      return res
        .status(400)
        .json({ message: "Valid old and new folder names are required" });
    }

    const parentPath = parentFolder
      ? path.join(baseUploadDir, parentFolder)
      : baseUploadDir;
    const oldFolderPath = path.join(parentPath, oldFolderName);
    const newFolderPath = path.join(parentPath, newFolderName);

    if (!fs.existsSync(oldFolderPath)) {
      return res.status(404).json({ message: "Old folder does not exist" });
    }

    if (fs.existsSync(newFolderPath)) {
      return res
        .status(400)
        .json({ message: "A folder with the new name already exists" });
    }

    fs.renameSync(oldFolderPath, newFolderPath);

    res.json({
      message: "Folder renamed successfully",
      oldFolderName,
      newFolderName,
    });
  } catch (error) {
    console.error("Error renaming folder:", error.message);
    res
      .status(500)
      .json({ message: "Error renaming folder", error: error.message });
  }
};

// Upload a file to a folder
const uploadFile = (req, res) => {
  try {
    if (!req.file) {
      console.error("Upload Error: No file received.");
      return res.status(400).json({ message: "No file uploaded" });
    }

    const uploadFolder = req.body.folder || "";
    const targetPath = path.join(baseUploadDir, uploadFolder);

    if (!fs.existsSync(targetPath)) {
      return res.status(400).json({ message: "Target folder does not exist" });
    }

    const newFilePath = path.join(targetPath, req.file.filename);
    fs.renameSync(req.file.path, newFilePath);

    res.json({
      message: "File uploaded successfully",
      fileName: req.file.filename,
      filePath: newFilePath.replace(/\\/g, "/"), // normalize path for frontend
      uploadFolder,
    });
  } catch (error) {
    console.error("Error uploading file:", error.message);
    res
      .status(500)
      .json({ message: "Error uploading file", error: error.message });
  }
};



module.exports = {
  ensureDefaultFolders,
  listFilesAndFolders,
  createFolder,
  uploadFile,
  renameFolder,
  
};
