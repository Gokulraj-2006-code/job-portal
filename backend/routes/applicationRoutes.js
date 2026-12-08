const express = require("express");
const router = express.Router();
const {
  applyToJob,
  getMyApplications,
  getApplicantsForJob,
  updateApplicationStatus,
} = require("../controllers/applicationController");
const { protect, authorize } = require("../middleware/auth");

router.post("/:jobId", protect, authorize("jobseeker"), applyToJob);
router.get("/mine", protect, authorize("jobseeker"), getMyApplications);
router.get("/job/:jobId", protect, authorize("recruiter", "admin"), getApplicantsForJob);
router.put("/:id/status", protect, authorize("recruiter", "admin"), updateApplicationStatus);

module.exports = router;
