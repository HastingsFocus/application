const express = require("express");
const router = express.Router();
const { protect, authorize } = require("../middleware/authMiddleware");
const {
  setDeadline,
  getCurrentDeadline,
  approveApplication,
  rejectApplication,
  getApplicationStats,
} = require("../controllers/adminController");
const Application = require("../models/Application");

// 🔐 Test route: only admin can see
router.get("/applications-test", protect, authorize("admin"), (req, res) => {
  res.json({ message: "Only admin can see this test route ✅" });
});

// 🔹 Admin sets new application deadline
router.post("/deadline", protect, authorize("admin"), setDeadline);

// 🔹 Admin gets current active deadline
router.get("/deadline", protect, authorize("admin"), getCurrentDeadline);

// 🔹 Admin: get all applications with optional filters (course/status)
router.get("/applications", protect, authorize("admin"), async (req, res) => {
  try {
    const query = {};
    if (req.query.course) query.course = req.query.course;
    if (req.query.status) query.status = req.query.status;

    const applications = await Application.find(query)
      .populate("user", "name email") // include student info
      .sort({ createdAt: -1 });

    res.status(200).json(applications);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
});

// 🔹 Admin: approve an application
router.put("/application/:id/approve", protect, authorize("admin"), approveApplication);

// 🔹 Admin: reject an application
router.put("/application/:id/reject", protect, authorize("admin"), rejectApplication);

// 🔹 Admin: dashboard statistics
router.get("/applications/stats", protect, authorize("admin"), getApplicationStats);

module.exports = router;