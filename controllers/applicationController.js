const Application = require("../models/Application");
const Deadline = require("../models/Deadline");

// Submit Application (Student)
exports.submitApplication = async (req, res) => {
  try {
    // 1️⃣ Check if files exist
    if (!req.files || !req.files.idCopy || !req.files.certificate || !req.files.photo) {
      return res.status(400).json({ message: "All files are required!" });
    }

    const { fullName, dateOfBirth, course } = req.body;

    // 2️⃣ Check active deadline
    const activeDeadline = await Deadline.findOne({ isOpen: true }).sort({ createdAt: -1 });

    if (!activeDeadline || !activeDeadline.isOpen || new Date() > activeDeadline.applicationDeadline) {
      return res.status(400).json({ message: "Application closed" });
    }

    // 3️⃣ Create application
    const application = new Application({
      user: req.user.id, // comes from authMiddleware protect
      fullName,
      dateOfBirth,
      course,
      documents: {
        idCopy: req.files.idCopy[0].path,
        certificate: req.files.certificate[0].path,
        photo: req.files.photo[0].path,
      },
    });

    await application.save();

    res.status(201).json({
      message: "Application submitted successfully!",
      application,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
};

// Get All Applications (Admin)
exports.getAllApplications = async (req, res) => {
  try {
    const applications = await Application.find()
      .populate("user", "name email") // show student name & email
      .sort({ createdAt: -1 });

    res.status(200).json(applications);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
};

// Get single application (Admin or student themselves)
exports.getApplicationById = async (req, res) => {
  try {
    const application = await Application.findById(req.params.id).populate(
      "user",
      "name email"
    );

    if (!application) return res.status(404).json({ message: "Application not found" });

    // Students can only see their own application
    if (req.user.role === "student" && req.user.id !== application.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized" });
    }

    res.status(200).json(application);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
};