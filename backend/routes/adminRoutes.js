const express = require("express");
const router = express.Router();
const {
  getAllUsers,
  toggleUserActive,
  deleteUser,
  getAllJobs,
  deleteAnyJob,
  getPlatformStats,
} = require("../controllers/adminController");
const { protect, authorize } = require("../middleware/auth");

router.use(protect, authorize("admin"));

router.get("/users", getAllUsers);
router.put("/users/:id/toggle-active", toggleUserActive);
router.delete("/users/:id", deleteUser);
router.get("/jobs", getAllJobs);
router.delete("/jobs/:id", deleteAnyJob);
router.get("/stats", getPlatformStats);

module.exports = router;
