const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema(
  {
    // Reference to the student user
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // Student details
    fullName: {
      type: String,
      required: true,
    },
    dateOfBirth: {
      type: Date,
      required: true,
    },
    course: {
      type: String,
      required: true,
    },

    // Uploaded documents
    documents: {
      idCopy: {
        type: String,
        required: true,
      },
      certificate: {
        type: String,
        required: true,
      },
      photo: {
        type: String,
        required: true,
      },
    },

    // Admin review status
    status: {
      type: String,
      enum: ["Pending", "Approved", "Rejected"],
      default: "Pending",
    },
  },
  { timestamps: true } // createdAt & updatedAt
);

module.exports = mongoose.model("Application", applicationSchema);