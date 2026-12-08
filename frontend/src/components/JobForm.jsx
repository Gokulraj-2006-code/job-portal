import { useState } from "react";

const JOB_TYPES = ["Full-time", "Part-time", "Internship", "Contract", "Remote"];

const defaultJob = {
  title: "",
  companyName: "",
  description: "",
  skillsRequired: [],
  location: "",
  jobType: "Full-time",
  experienceRequired: 0,
  salaryRange: { min: 0, max: 0 },
  vacancies: 1,
};

const JobForm = ({ initialValue, onSubmit, submitLabel = "Post job" }) => {
  const [job, setJob] = useState(initialValue || defaultJob);
  const [skillInput, setSkillInput] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const update = (field, value) => setJob({ ...job, [field]: value });

  const addSkill = () => {
    if (skillInput.trim() && !job.skillsRequired.includes(skillInput.trim())) {
      update("skillsRequired", [...job.skillsRequired, skillInput.trim()]);
    }
    setSkillInput("");
  };
  const removeSkill = (skill) => update("skillsRequired", job.skillsRequired.filter((s) => s !== skill));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      await onSubmit(job);
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="card p-6 space-y-4">
      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className="text-sm font-medium block mb-1">Job title</label>
          <input
            required
            className="w-full border border-border rounded-md px-3 py-2"
            value={job.title}
            onChange={(e) => update("title", e.target.value)}
          />
        </div>
        <div>
          <label className="text-sm font-medium block mb-1">Company name</label>
          <input
            required
            className="w-full border border-border rounded-md px-3 py-2"
            value={job.companyName}
            onChange={(e) => update("companyName", e.target.value)}
          />
        </div>
        <div>
          <label className="text-sm font-medium block mb-1">Location</label>
          <input
            required
            className="w-full border border-border rounded-md px-3 py-2"
            value={job.location}
            onChange={(e) => update("location", e.target.value)}
          />
        </div>
        <div>
          <label className="text-sm font-medium block mb-1">Job type</label>
          <select
            className="w-full border border-border rounded-md px-3 py-2"
            value={job.jobType}
            onChange={(e) => update("jobType", e.target.value)}
          >
            {JOB_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="text-sm font-medium block mb-1">Experience required (years)</label>
          <input
            type="number"
            min="0"
            className="w-full border border-border rounded-md px-3 py-2"
            value={job.experienceRequired}
            onChange={(e) => update("experienceRequired", Number(e.target.value))}
          />
        </div>
        <div>
          <label className="text-sm font-medium block mb-1">Vacancies</label>
          <input
            type="number"
            min="1"
            className="w-full border border-border rounded-md px-3 py-2"
            value={job.vacancies}
            onChange={(e) => update("vacancies", Number(e.target.value))}
          />
        </div>
        <div>
          <label className="text-sm font-medium block mb-1">Min salary (annual)</label>
          <input
            type="number"
            min="0"
            className="w-full border border-border rounded-md px-3 py-2"
            value={job.salaryRange.min}
            onChange={(e) => update("salaryRange", { ...job.salaryRange, min: Number(e.target.value) })}
          />
        </div>
        <div>
          <label className="text-sm font-medium block mb-1">Max salary (annual)</label>
          <input
            type="number"
            min="0"
            className="w-full border border-border rounded-md px-3 py-2"
            value={job.salaryRange.max}
            onChange={(e) => update("salaryRange", { ...job.salaryRange, max: Number(e.target.value) })}
          />
        </div>
      </div>

      <div>
        <label className="text-sm font-medium block mb-1">Description</label>
        <textarea
          required
          className="w-full border border-border rounded-md px-3 py-2 h-32"
          value={job.description}
          onChange={(e) => update("description", e.target.value)}
        />
      </div>

      <div>
        <label className="text-sm font-medium block mb-1">Skills required</label>
        <div className="flex gap-2 mb-2">
          <input
            className="flex-1 border border-border rounded-md px-3 py-2"
            value={skillInput}
            placeholder="Add a skill and press Enter"
            onChange={(e) => setSkillInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addSkill())}
          />
          <button type="button" onClick={addSkill} className="border border-border px-4 rounded-md text-sm">
            Add
          </button>
        </div>
        <div className="flex flex-wrap gap-2">
          {job.skillsRequired.map((skill) => (
            <span key={skill} className="text-xs bg-amber-50 text-amber-600 px-2.5 py-1 rounded-full flex items-center gap-1.5">
              {skill}
              <button type="button" onClick={() => removeSkill(skill)} className="hover:text-status-rejected">
                ×
              </button>
            </span>
          ))}
        </div>
      </div>

      {error && <p className="text-status-rejected text-sm">{error}</p>}

      <button
        type="submit"
        disabled={saving}
        className="bg-forest-500 text-white px-6 py-2.5 rounded-md hover:bg-forest-600 disabled:opacity-60"
      >
        {saving ? "Saving…" : submitLabel}
      </button>
    </form>
  );
};

export default JobForm;
