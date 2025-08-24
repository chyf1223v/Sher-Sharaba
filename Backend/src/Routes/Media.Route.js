const express = require("express");
const router = express.Router();
const upload = require("../Utils/multerConfig"); 
const { ensureDefaultFolders, listFilesAndFolders, createFolder, uploadFile} = require("../controllers/Media.Controller");
const ensureAuthenticated = require("../middelweres/AuthE");
// const { default: verifyToken } = require("../middelweres/Authentication.js");

// Ensure default folders exist on startup
ensureDefaultFolders(); 

// Routes
router.get("/list", listFilesAndFolders);
router.post("/create-folder", createFolder);
router.post("/upload", upload.single("file"), uploadFile);
router.get("/product", ensureAuthenticated, async(req , res)=>{
         console.log(req.user)
         res.status(200).json([
            {
                  "name": "File1",
                  "price": 100,
                  "description": "This is file 1",
            }
            ,
            {
                  "name": "File2",
                  "price": 200,
                  "description": "This is file 2",
            }
         ])
} )


module.exports = router;
