const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema({
  event: {
    type: String,
    required: true,
    trim: true,
  },
  type: {
    type: String,
    enum: ["offline", "online"],
    required: true,
  },
  location: {
    type: String,
    required: true,
  },
  theme: {
    type: String,
    trim: true,
  },
  date: {
    type: Date,
    required: true,
  },
  time: {
    type: String,
    required: true,
  },
});

const Event = mongoose.model("Event", eventSchema);

module.exports = Event;
