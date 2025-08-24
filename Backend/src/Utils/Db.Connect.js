const mongoose = require('mongoose');

const connectDb = async () => {
  try {
    const conn = await mongoose.connect("mongodb+srv://csingh6640:Chetan1234@cluster0.grd57.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0");
    console.log(`MongoDB Connected`);
  } catch (error) {
    console.error('Error connecting to MongoDB:', error.message);
  }
};

module.exports = connectDb;
