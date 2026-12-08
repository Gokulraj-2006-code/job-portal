const User = require("../models/User");
const Job = require("../models/Job");
const Application = require("../models/Application");

// @route GET /api/admin/users
const getAllUsers = async (req, res) => {
  const { role } = req.query;
  const filter = role ? { role } : {};
  const users = await User.find(filter).select("-password").sort({ createdAt: -1 });
  res.json(users);
};

// @route PUT /api/admin/users/:id/toggle-active
const toggleUserActive = async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) return res.status(404).json({ message: "User not found" });
  if (user.role === "admin") {
    return res.status(400).json({ message: "Admin accounts cannot be deactivated" });
  }

  user.isActive = !user.isActive;
  await user.save();
  res.json({ message: `User ${user.isActive ? "activated" : "deactivated"}`, user: user.toSafeObject() });
};

// @route DELETE /api/admin/users/:id
const deleteUser = async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) return res.status(404).json({ message: "User not found" });
  if (user.role === "admin") {
    return res.status(400).json({ message: "Admin accounts cannot be deleted" });
  }

  await user.deleteOne();
  res.json({ message: "User deleted successfully" });
};

// @route GET /api/admin/jobs
const getAllJobs = async (req, res) => {
  const jobs = await Job.find().populate("recruiter", "name email").sort({ createdAt: -1 });
  res.json(jobs);
};

// @route DELETE /api/admin/jobs/:id
const deleteAnyJob = async (req, res) => {
  const job = await Job.findById(req.params.id);
  if (!job) return res.status(404).json({ message: "Job not found" });
  await job.deleteOne();
  res.json({ message: "Job removed by admin" });
};

// @route GET /api/admin/stats
const getPlatformStats = async (req, res) => {
  const [jobSeekers, recruiters, jobs, applications] = await Promise.all([
    User.countDocuments({ role: "jobseeker" }),
    User.countDocuments({ role: "recruiter" }),
    Job.countDocuments(),
    Application.countDocuments(),
  ]);
  res.json({ jobSeekers, recruiters, jobs, applications });
};

module.exports = { getAllUsers, toggleUserActive, deleteUser, getAllJobs, deleteAnyJob, getPlatformStats };
