const express = require("express");
const connectDb = require("./src/Utils/Db.Connect");
const dotenv = require("dotenv");
const cors = require("cors");
const bodyParser = require("body-parser"); // ✅ Correct import
const path = require("path");
const RouterPath = require("./src/Routes/Tabs.Route");
const MediaRoutes = require("./src/Routes/Media.Route");


const app = express();
dotenv.config();

// Connect to DB
connectDb();

// Middleware
app.use(express.json());
app.use(bodyParser.json()); // ✅ Use body-parser correctly

// Static folder for file access
app.use("/Uploads", express.static(path.join(__dirname, "Uploads")));


// CORS
app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173", // Allow frontend
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE"], // Allow more if needed
  })
);

// Routes
// app.use(fileUpload()); // Optional if you're handling file uploads
app.use("/api", RouterPath);
app.use("/api/media", MediaRoutes);


// Start server
const PORT = process.env.PORT_URL|| 3000; // Fallback for local dev
app.listen(PORT, () => {
  console.log(`✅ Server is listening on port ${PORT}`);
});
