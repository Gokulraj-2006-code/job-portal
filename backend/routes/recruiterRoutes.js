const express = require("express");
const router = express.Router();
const { getProfile, updateProfile, getDashboard } = require("../controllers/recruiterController");
const { protect, authorize } = require("../middleware/auth");

router.use(protect, authorize("recruiter"));

router.get("/profile", getProfile);
router.put("/profile", updateProfile);
router.get("/dashboard", getDashboard);

module.exports = router;
