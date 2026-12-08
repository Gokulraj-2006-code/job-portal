const mongoose = require("mongoose");

const educationSchema = new mongoose.Schema(
  {
    degree: String,
    institution: String,
    yearOfCompletion: Number,
  },
  { _id: false }
);

const experienceSchema = new mongoose.Schema(
  {
    title: String,
    company: String,
    durationMonths: Number,
    description: String,
  },
  { _id: false }
);

const jobSeekerProfileSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, unique: true },
    phone: { type: String, default: "" },
    location: { type: String, default: "" },
    headline: { type: String, default: "" },
    skills: { type: [String], default: [] },
    education: { type: [educationSchema], default: [] },
    experience: { type: [experienceSchema], default: [] },
    totalExperienceYears: { type: Number, default: 0 },
    resume: {
      fileName: { type: String, default: "" },
      filePath: { type: String, default: "" },
      uploadedAt: { type: Date },
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("JobSeekerProfile", jobSeekerProfileSchema);
