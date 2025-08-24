const mongoose = require("mongoose");

const storySchema = new mongoose.Schema(
  {
    coverImage: {
      type: String,
      required: true,
    },
    thumbnail: {
      type: String,
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    author: {
      type: String,
      required: true,
    },
    authorAge: {
      type: Number,
      required: true,
    },
    authorGender: {
      type: String,
      enum: ["male", "female", "other"],
      required: true,
    },
    authorLocation: {
      type: String,
      required: true,
    },
    country: {
      type: String,
      enum: ["India", "Other"],
      required: true,
    },
    description: {
      type: String,
      required: true,
    },

    // 🆕 Multilingual type
    type: {
      type: String,
      enum: [
        "story", "novel", "poetry",
        "कवि", "कविता", "कहानिकार", "कहानी", "उपन्यास", "उपन्यासकार", "गीतकार", "गीत",
        "شاعر", "نظم", "کہانی نویس", "کہانی", "ناول", "ناول نگار", "گیت کار", "گیت"
      ],
      required: true,
    },

    language: {
      type: String,
      enum: ["hindi", "english", "urdu"],
      required: true,
    },

    script: {
      type: String,
      enum: ["devnagri", "roman"],
      required: true,
    },

    genre: {
      type: String,
      required: true,
    },

    period: {
      type: String,
      required: true,
    },

    reference: {
      type: String,
    },

    status: {
      type: String,
      enum: ["published", "not_published"],
      required: true,
    },

    publicationDate: {
      type: Date,
      required: true,
    },

    publisherName: {
      type: String,
      required: true,
    },

    // ✅ Hindi/Urdu Specific
    kal: {
      type: String,
      default: '',
    },
    kalOther: {
      type: String,
      default: '',
    },
    vishay: {
      type: String,
      default: '',
    },
    varg: {
      type: String,
      enum: ["naye", "prashiddh", "suprashiddh", "legendary", ""],
      default: '',
    },

    // ✅ New Category Type & Category
    categoryType: {
      type: String,
      enum: [
        "rachna",
        "rachnakar",
        "kaal",
        "vishay",
        "ling",
        "vichar",
        "sthiti",
      ],
    },
    category: {
      type: String,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Story", storySchema);
