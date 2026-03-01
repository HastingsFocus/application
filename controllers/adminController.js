const Deadline = require("../models/Deadline");
const Application = require("../models/Application");

// 🔹 Admin sets a new application deadline
exports.setDeadline = async (req, res) => {
  try {
    const { applicationDeadline } = req.body;
    if (!applicationDeadline) {
      return res.status(400).json({ message: "Deadline date is required ❌" });
    }

    // Close previous deadlines
    await Deadline.updateMany({}, { isOpen: false });

    const deadline = new Deadline({
      applicationDeadline,
      isOpen: true,
    });

    await deadline.save();

    res.status(201).json({ message: "Deadline set successfully ✅", deadline });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
};

// 🔹 Admin gets current active deadline
exports.getCurrentDeadline = async (req, res) => {
  try {
    const deadline = await Deadline.findOne({ isOpen: true }).sort({ createdAt: -1 });

    if (!deadline) return res.status(404).json({ message: "No active deadline ❌" });

    res.status(200).json(deadline);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
};

// 🔹 Admin approves an application
exports.approveApplication = async (req, res) => {
  try {
    const application = await Application.findById(req.params.id);
    if (!application) return res.status(404).json({ message: "Application not found ❌" });

    application.status = "Approved";
    await application.save();

    res.status(200).json({ message: "Application approved ✅", application });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
};

// 🔹 Admin rejects an application
exports.rejectApplication = async (req, res) => {
  try {
    const application = await Application.findById(req.params.id);
    if (!application) return res.status(404).json({ message: "Application not found ❌" });

    application.status = "Rejected";
    await application.save();

    res.status(200).json({ message: "Application rejected ❌", application });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
};

// 🔹 Admin dashboard statistics
exports.getApplicationStats = async (req, res) => {
  try {
    const total = await Application.countDocuments();
    const pending = await Application.countDocuments({ status: "Pending" });
    const approved = await Application.countDocuments({ status: "Approved" });
    const rejected = await Application.countDocuments({ status: "Rejected" });

    res.status(200).json({ total, pending, approved, rejected });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
};