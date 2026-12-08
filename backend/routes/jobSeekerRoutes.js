const express = require("express");
const router = express.Router();
const { getProfile, updateProfile, uploadResume } = require("../controllers/jobSeekerController");
const { protect, authorize } = require("../middleware/auth");
const upload = require("../middleware/upload");

router.use(protect, authorize("jobseeker"));

router.get("/profile", getProfile);
router.put("/profile", updateProfile);
router.post("/resume", upload.single("resume"), uploadResume);

module.exports = router;
