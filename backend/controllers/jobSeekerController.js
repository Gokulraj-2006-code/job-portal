const JobSeekerProfile = require("../models/JobSeekerProfile");
const fs = require("fs");

// @route GET /api/jobseeker/profile
const getProfile = async (req, res) => {
  const profile = await JobSeekerProfile.findOne({ user: req.user._id }).populate(
    "user",
    "name email"
  );
  if (!profile) return res.status(404).json({ message: "Profile not found" });
  res.json(profile);
};

// @route PUT /api/jobseeker/profile
const updateProfile = async (req, res) => {
  const { phone, location, headline, skills, education, experience, totalExperienceYears } =
    req.body;

  const profile = await JobSeekerProfile.findOneAndUpdate(
    { user: req.user._id },
    {
      $set: {
        ...(phone !== undefined && { phone }),
        ...(location !== undefined && { location }),
        ...(headline !== undefined && { headline }),
        ...(skills !== undefined && { skills }),
        ...(education !== undefined && { education }),
        ...(experience !== undefined && { experience }),
        ...(totalExperienceYears !== undefined && { totalExperienceYears }),
      },
    },
    { new: true, upsert: true }
  );

  res.json(profile);
};

// @route POST /api/jobseeker/resume
const uploadResume = async (req, res) => {
  if (!req.file) return res.status(400).json({ message: "No resume file uploaded" });

  const profile = await JobSeekerProfile.findOne({ user: req.user._id });

  // remove old resume file if present
  if (profile.resume && profile.resume.filePath && fs.existsSync(profile.resume.filePath)) {
    fs.unlink(profile.resume.filePath, () => {});
  }

  profile.resume = {
    fileName: req.file.originalname,
    filePath: req.file.path,
    uploadedAt: new Date(),
  };
  await profile.save();

  res.json({ message: "Resume uploaded successfully", resume: profile.resume });
};

module.exports = { getProfile, updateProfile, uploadResume };
