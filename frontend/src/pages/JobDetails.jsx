import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";

const JobDetails = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const [coverNote, setCoverNote] = useState("");
  const [status, setStatus] = useState({ type: "", message: "" });
  const [applying, setApplying] = useState(false);

  useEffect(() => {
    api.get(`/jobs/${id}`).then(({ data }) => setJob(data));
  }, [id]);

  const handleApply = async () => {
    if (!user) return navigate("/login");
    if (user.role !== "jobseeker") {
      setStatus({ type: "error", message: "Only job seeker accounts can apply." });
      return;
    }
    setApplying(true);
    setStatus({ type: "", message: "" });
    try {
      await api.post(`/applications/${id}`, { coverNote });
      setStatus({ type: "success", message: "Application submitted. You can track it from your dashboard." });
    } catch (err) {
      setStatus({ type: "error", message: err.response?.data?.message || "Could not submit application." });
    } finally {
      setApplying(false);
    }
  };

  if (!job) return <p className="max-w-3xl mx-auto px-6 py-10 text-gray-500">Loading…</p>;

  return (
    <div className="max-w-3xl mx-auto px-6 py-10">
      <span className="eyebrow bg-forest-50 text-forest-600 px-2.5 py-1 rounded">{job.jobType}</span>
      <h1 className="font-display text-3xl mt-3">{job.title}</h1>
      <p className="text-gray-600 mt-1">
        {job.companyName} &middot; {job.location}
      </p>

      <div className="flex gap-6 mt-4 text-sm text-gray-500">
        <span>{job.experienceRequired}+ yrs experience</span>
        <span>{job.vacancies} opening(s)</span>
        {job.salaryRange?.max > 0 && (
          <span className="font-mono">
            ₹{job.salaryRange.min / 100000}L – ₹{job.salaryRange.max / 100000}L
          </span>
        )}
      </div>

      {job.skillsRequired?.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mt-4">
          {job.skillsRequired.map((skill) => (
            <span key={skill} className="text-xs bg-amber-50 text-amber-600 px-2 py-0.5 rounded-full">
              {skill}
            </span>
          ))}
        </div>
      )}

      <div className="card p-6 mt-6">
        <h2 className="font-display text-lg mb-2">About this role</h2>
        <p className="text-gray-700 whitespace-pre-line leading-relaxed">{job.description}</p>
      </div>

      <div className="card p-6 mt-6">
        <h2 className="font-display text-lg mb-3">Apply</h2>
        <textarea
          placeholder="Optional note to the recruiter…"
          className="w-full border border-border rounded-md px-3 py-2 h-24"
          value={coverNote}
          onChange={(e) => setCoverNote(e.target.value)}
        />
        <button
          onClick={handleApply}
          disabled={applying || job.status !== "Open"}
          className="mt-3 bg-forest-500 text-white px-6 py-2.5 rounded-md hover:bg-forest-600 transition-colors disabled:opacity-60"
        >
          {job.status !== "Open" ? "Applications closed" : applying ? "Submitting…" : "Apply now"}
        </button>
        {status.message && (
          <p className={`text-sm mt-3 ${status.type === "error" ? "text-status-rejected" : "text-forest-500"}`}>
            {status.message}
          </p>
        )}
        {!user && <p className="text-sm text-gray-500 mt-3">You'll need to log in as a job seeker to apply.</p>}
      </div>
    </div>
  );
};

export default JobDetails;
