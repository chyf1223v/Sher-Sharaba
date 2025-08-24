const mongoose = require('mongoose');

const PartnershipSchema = new mongoose.Schema({
  // Basic Information
  name: {
    type: String,
    required: [true, 'Full name or organization name is required']
  },
  contactPerson: String,
  email: {
    type: String,
    required: [true, 'Email is required'],
    match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, 'Please fill a valid email address']
  },
  phone: {
    type: String,
    required: [true, 'Phone number is required']
  },
  website: String,
  location: {
    type: String,
    required: [true, 'Location/address is required']
  },

  // Partnership Categories
  partnershipTypes: {
    financePartner: Boolean,
    resourcePartner: Boolean,
    teamPartner: Boolean,
    otherPartner: Boolean,
    otherPartnerDetails: String
  },
  partnerRole: String,

  // Finance Partner Details
  financeDetails: {
    contributionAmount: String,
    paymentMode: String,
    fundingConditions: String,
    totalDonationAmount: String,
    donationFrequency: {
      type: String,
      enum: ['One-time', 'Monthly', 'Quarterly', 'Annually', '']
    }
  },

  // Resource Partner Details
  resourceDetails: {
    resourceTypes: [{
      type: String,
      enum: ['volunteers', 'infrastructure', 'venue', 'team', 'other']
    }],
    resourceAvailability: String,  
    resourceQuantity: String,
    resourceDescription: String
  },

  // Team Partner Details
  teamDetails: {
    servicesProvided: [{
      type: String,
      enum: ['writing', 'marketing', 'events', 'training', 'technical', 'other']
    }],
    collaborationMode: {
      type: String,
      enum: ['Remote', 'On-site', 'Hybrid', '']
    },
    serviceDuration: String,
    workHours: String,
    workTiming: String
  },

  // Additional Information
  experience: String,
  reason: String,
  additionalComments: String,

  // Agreements
  agreement: {
    type: Boolean,
    required: [true, 'You must agree to the terms and conditions'],
    validate: {
      validator: function(v) {
        return v === true;
      },
      message: 'You must agree to the terms and conditions'
    }
  },
  infoAccurate: {
    type: Boolean,
    required: [true, 'You must confirm the information is accurate'],
    validate: {
      validator: function(v) {
        return v === true;
      },
      message: 'You must confirm the information is accurate'
    }
  },

  // Metadata
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  },
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected', 'archived'],
    default: 'pending'
  }
});

// Update the updatedAt field before saving
PartnershipSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Partnership', PartnershipSchema);