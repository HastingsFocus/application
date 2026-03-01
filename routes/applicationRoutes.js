const express = require("express");
const router = express.Router();
const upload = require("../middleware/uploadMiddleware");
const {
  submitApplication,
  getAllApplications,
  getApplicationById,
} = require("../controllers/applicationController");

const { protect, authorize } = require("../middleware/authMiddleware");

// 🔐 Student submits application
router.post(
  "/submit",
  protect,
  authorize("student"),
  upload.fields([
    { name: "idCopy", maxCount: 1 },
    { name: "certificate", maxCount: 1 },
    { name: "photo", maxCount: 1 },
  ]),
  submitApplication
);

// 🔐 Admin views all applications
router.get("/all", protect, authorize("admin"), getAllApplications);

// 🔐 Get single application (admin or student)
router.get("/:id", protect, getApplicationById);

module.exports = router;