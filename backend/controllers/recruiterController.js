const RecruiterProfile = require("../models/RecruiterProfile");
const Job = require("../models/Job");
const Application = require("../models/Application");

// @route GET /api/recruiter/profile
const getProfile = async (req, res) => {
  const profile = await RecruiterProfile.findOne({ user: req.user._id }).populate(
    "user",
    "name email"
  );
  if (!profile) return res.status(404).json({ message: "Profile not found" });
  res.json(profile);
};

// @route PUT /api/recruiter/profile
const updateProfile = async (req, res) => {
  const { companyName, companyWebsite, companyDescription, industry, location, designation, phone } =
    req.body;

  const profile = await RecruiterProfile.findOneAndUpdate(
    { user: req.user._id },
    {
      $set: {
        ...(companyName !== undefined && { companyName }),
        ...(companyWebsite !== undefined && { companyWebsite }),
        ...(companyDescription !== undefined && { companyDescription }),
        ...(industry !== undefined && { industry }),
        ...(location !== undefined && { location }),
        ...(designation !== undefined && { designation }),
        ...(phone !== undefined && { phone }),
      },
    },
    { new: true, upsert: true }
  );

  res.json(profile);
};

// @route GET /api/recruiter/dashboard
const getDashboard = async (req, res) => {
  const jobs = await Job.find({ recruiter: req.user._id });
  const jobIds = jobs.map((j) => j._id);
  const applications = await Application.find({ job: { $in: jobIds } });

  const statusCounts = { Applied: 0, Shortlisted: 0, Selected: 0, Rejected: 0 };
  applications.forEach((a) => {
    statusCounts[a.status] = (statusCounts[a.status] || 0) + 1;
  });

  res.json({
    totalJobs: jobs.length,
    openJobs: jobs.filter((j) => j.status === "Open").length,
    totalApplicants: applications.length,
    statusCounts,
  });
};

module.exports = { getProfile, updateProfile, getDashboard };
