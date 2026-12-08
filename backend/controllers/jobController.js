const Job = require("../models/Job");

// @route POST /api/jobs   (recruiter)
const createJob = async (req, res) => {
  try {
    const {
      title,
      companyName,
      description,
      skillsRequired,
      location,
      jobType,
      experienceRequired,
      salaryRange,
      vacancies,
    } = req.body;

    if (!title || !companyName || !description || !location) {
      return res.status(400).json({ message: "Title, company, description and location are required" });
    }

    const job = await Job.create({
      recruiter: req.user._id,
      title,
      companyName,
      description,
      skillsRequired: skillsRequired || [],
      location,
      jobType,
      experienceRequired,
      salaryRange,
      vacancies,
    });

    res.status(201).json(job);
  } catch (err) {
    res.status(500).json({ message: "Failed to create job", error: err.message });
  }
};

// @route PUT /api/jobs/:id   (recruiter, owner only)
const updateJob = async (req, res) => {
  const job = await Job.findById(req.params.id);
  if (!job) return res.status(404).json({ message: "Job not found" });
  if (job.recruiter.toString() !== req.user._id.toString()) {
    return res.status(403).json({ message: "You can only edit your own job postings" });
  }

  Object.assign(job, req.body);
  await job.save();
  res.json(job);
};

// @route DELETE /api/jobs/:id  (recruiter, owner only)
const deleteJob = async (req, res) => {
  const job = await Job.findById(req.params.id);
  if (!job) return res.status(404).json({ message: "Job not found" });
  if (job.recruiter.toString() !== req.user._id.toString() && req.user.role !== "admin") {
    return res.status(403).json({ message: "You can only delete your own job postings" });
  }

  await job.deleteOne();
  res.json({ message: "Job deleted successfully" });
};

// @route GET /api/jobs/:id
const getJobById = async (req, res) => {
  const job = await Job.findById(req.params.id).populate("recruiter", "name email");
  if (!job) return res.status(404).json({ message: "Job not found" });
  res.json(job);
};

// @route GET /api/jobs/recruiter/mine  (recruiter's own postings)
const getMyJobs = async (req, res) => {
  const jobs = await Job.find({ recruiter: req.user._id }).sort({ createdAt: -1 });
  res.json(jobs);
};

// @route GET /api/jobs   (public search + filter)
// query params: keyword, location, jobType, minExperience, maxExperience, page, limit
const searchJobs = async (req, res) => {
  const {
    keyword,
    location,
    jobType,
    minExperience,
    maxExperience,
    page = 1,
    limit = 10,
  } = req.query;

  const filter = { status: "Open" };

  if (keyword) {
    filter.$or = [
      { title: { $regex: keyword, $options: "i" } },
      { companyName: { $regex: keyword, $options: "i" } },
      { skillsRequired: { $regex: keyword, $options: "i" } },
    ];
  }
  if (location) filter.location = { $regex: location, $options: "i" };
  if (jobType) filter.jobType = jobType;
  if (minExperience || maxExperience) {
    filter.experienceRequired = {};
    if (minExperience) filter.experienceRequired.$gte = Number(minExperience);
    if (maxExperience) filter.experienceRequired.$lte = Number(maxExperience);
  }

  const skip = (Number(page) - 1) * Number(limit);
  const [jobs, total] = await Promise.all([
    Job.find(filter).sort({ createdAt: -1 }).skip(skip).limit(Number(limit)),
    Job.countDocuments(filter),
  ]);

  res.json({
    jobs,
    total,
    page: Number(page),
    totalPages: Math.ceil(total / Number(limit)),
  });
};

module.exports = { createJob, updateJob, deleteJob, getJobById, getMyJobs, searchJobs };
