import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../api/axios";

const ManageJobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = () => {
    setLoading(true);
    api
      .get("/jobs/recruiter/mine")
      .then(({ data }) => setJobs(data))
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this job posting? This cannot be undone.")) return;
    await api.delete(`/jobs/${id}`);
    setJobs(jobs.filter((j) => j._id !== id));
  };

  const toggleStatus = async (job) => {
    const nextStatus = job.status === "Open" ? "Closed" : "Open";
    const { data } = await api.put(`/jobs/${job._id}`, { status: nextStatus });
    setJobs(jobs.map((j) => (j._id === job._id ? data : j)));
  };

  return (
    <div className="max-w-5xl mx-auto px-6 py-10">
      <div className="flex items-center justify-between mb-8">
        <div>
          <p className="eyebrow mb-1">Recruiter</p>
          <h1 className="font-display text-3xl">Manage postings</h1>
        </div>
        <Link
          to="/recruiter/jobs/new"
          className="bg-forest-500 text-white px-5 py-2.5 rounded-md hover:bg-forest-600 transition-colors"
        >
          Post a new job
        </Link>
      </div>

      {loading ? (
        <p className="text-gray-500">Loading…</p>
      ) : jobs.length === 0 ? (
        <p className="text-gray-500">You haven't posted any jobs yet.</p>
      ) : (
        <div className="space-y-3">
          {jobs.map((job) => (
            <div key={job._id} className="card p-4 flex items-center justify-between gap-4">
              <div>
                <p className="font-medium">{job.title}</p>
                <p className="text-sm text-gray-500">
                  {job.location} &middot; {job.jobType} &middot;{" "}
                  <span className={job.status === "Open" ? "text-forest-500" : "text-status-rejected"}>
                    {job.status}
                  </span>
                </p>
              </div>
              <div className="flex gap-3 text-sm flex-shrink-0">
                <Link to={`/recruiter/jobs/${job._id}/applicants`} className="text-forest-500 font-medium">
                  Applicants
                </Link>
                <Link to={`/recruiter/jobs/${job._id}/edit`} className="text-forest-500 font-medium">
                  Edit
                </Link>
                <button onClick={() => toggleStatus(job)} className="text-gray-500 font-medium">
                  {job.status === "Open" ? "Close" : "Reopen"}
                </button>
                <button onClick={() => handleDelete(job._id)} className="text-status-rejected font-medium">
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ManageJobs;
