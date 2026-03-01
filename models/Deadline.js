const mongoose = require("mongoose");

const deadlineSchema = new mongoose.Schema(
  {
    applicationDeadline: {
      type: Date,
      required: true,
    },
    isOpen: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Deadline", deadlineSchema);