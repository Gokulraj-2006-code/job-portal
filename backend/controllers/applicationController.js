const Application = require("../models/Application");
const Job = require("../models/Job");
const JobSeekerProfile = require("../models/JobSeekerProfile");

// @route POST /api/applications/:jobId   (jobseeker)
const applyToJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.jobId);
    if (!job) return res.status(404).json({ message: "Job not found" });
    if (job.status !== "Open") {
      return res.status(400).json({ message: "This job is no longer accepting applications" });
    }

    const profile = await JobSeekerProfile.findOne({ user: req.user._id });
    if (!profile || !profile.resume || !profile.resume.filePath) {
      return res.status(400).json({ message: "Please upload a resume before applying" });
    }

    const existing = await Application.findOne({ job: job._id, applicant: req.user._id });
    if (existing) {
      return res.status(409).json({ message: "You have already applied to this job" });
    }

    const application = await Application.create({
      job: job._id,
      applicant: req.user._id,
      recruiter: job.recruiter,
      resumeSnapshot: { fileName: profile.resume.fileName, filePath: profile.resume.filePath },
      coverNote: req.body.coverNote || "",
    });

    res.status(201).json(application);
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({ message: "You have already applied to this job" });
    }
    res.status(500).json({ message: "Failed to submit application", error: err.message });
  }
};

// @route GET /api/applications/mine   (jobseeker - track own applications)
const getMyApplications = async (req, res) => {
  const applications = await Application.find({ applicant: req.user._id })
    .populate("job", "title companyName location jobType status")
    .sort({ createdAt: -1 });
  res.json(applications);
};

// @route GET /api/applications/job/:jobId   (recruiter - view applicants for a job)
const getApplicantsForJob = async (req, res) => {
  const job = await Job.findById(req.params.jobId);
  if (!job) return res.status(404).json({ message: "Job not found" });
  if (job.recruiter.toString() !== req.user._id.toString() && req.user.role !== "admin") {
    return res.status(403).json({ message: "You can only view applicants for your own jobs" });
  }

  const applications = await Application.find({ job: req.params.jobId })
    .populate("applicant", "name email")
    .sort({ createdAt: -1 });

  res.json(applications);
};

// @route PUT /api/applications/:id/status   (recruiter)
const updateApplicationStatus = async (req, res) => {
  const { status } = req.body;
  const allowed = ["Applied", "Shortlisted", "Selected", "Rejected"];
  if (!allowed.includes(status)) {
    return res.status(400).json({ message: "Invalid status value" });
  }

  const application = await Application.findById(req.params.id);
  if (!application) return res.status(404).json({ message: "Application not found" });
  if (application.recruiter.toString() !== req.user._id.toString() && req.user.role !== "admin") {
    return res.status(403).json({ message: "You can only manage applicants for your own jobs" });
  }

  application.status = status;
  application.statusHistory.push({ status, changedAt: new Date() });
  await application.save();

  res.json(application);
};

module.exports = { applyToJob, getMyApplications, getApplicantsForJob, updateApplicationStatus };
