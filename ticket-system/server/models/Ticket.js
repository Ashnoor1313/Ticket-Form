const mongoose = require("mongoose");

const TicketSchema = new mongoose.Schema({
  // Ticket Info
  callReceiveDate: { type: Date },
  dueDate: { type: Date },
  statusOfCall: { type: String },
  callType: { type: String },

  // Customer / Project
  customerName: { type: String },
  projectName: { type: String },
  projectType: { type: String },
  customerCallNumber: { type: String },
  customerSPOC: { type: String },

  // Address
  address: { type: String },
  city: { type: String },
  state: { type: String },
  pincode: { type: String },
  siteType: { type: String },

  // User Info
  userName: { type: String },
  userContactNumber: { type: String },
  userMailId: { type: String },

  // Asset Info
  assetType: { type: String },
  assetSerialNumber: { type: String },
  solutionId: { type: String },

  // Issue
  issueReported: { type: String },

  // Metadata
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Ticket", TicketSchema);
