// const cloudinary = require('cloudinary').v2;
// const { CloudinaryStorage } = require('multer-storage-cloudinary');
// const multer = require('multer');
// const dotenv = require('dotenv')

// dotenv.config();

// cloudinary.config({
//   cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
//   api_key: process.env.CLOUDINARY_API_KEY,
//   api_secret: process.env.CLOUDINARY_API_SECRET
// });

// console.log('Cloudinary configuration:', {
//   cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
//   api_key: process.env.CLOUDINARY_API_KEY,
//   api_secret: process.env.CLOUDINARY_API_SECRET ? '******' : undefined
// });

// const storage = new CloudinaryStorage({
//   cloudinary: cloudinary,
//   params: async (req, file) => {
//     console.log('File received:', file);
//     return {
//       folder: 'Story', // replace with your folder
//       public_id: `${Date.now()}-${file.originalname.split('.')[0]}`
//     };
//   }
// });

// const upload = multer({ storage: storage });

// module.exports = { cloudinary, upload };