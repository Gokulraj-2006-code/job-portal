const express = require("express");
const router = express.Router();
const {
  createJob,
  updateJob,
  deleteJob,
  getJobById,
  getMyJobs,
  searchJobs,
} = require("../controllers/jobController");
const { protect, authorize } = require("../middleware/auth");

// Public
router.get("/", searchJobs);

// Recruiter-only (must come before /:id to avoid route collision)
router.get("/recruiter/mine", protect, authorize("recruiter"), getMyJobs);
router.post("/", protect, authorize("recruiter"), createJob);
router.put("/:id", protect, authorize("recruiter"), updateJob);
router.delete("/:id", protect, authorize("recruiter", "admin"), deleteJob);

// Public
router.get("/:id", getJobById);

module.exports = router;
