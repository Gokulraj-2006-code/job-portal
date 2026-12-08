import { useEffect, useState } from "react";
import api from "../../api/axios";

const ManageJobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/admin/jobs")
      .then(({ data }) => setJobs(data))
      .finally(() => setLoading(false));
  }, []);

  const remove = async (id) => {
    if (!window.confirm("Remove this job posting from the platform?")) return;
    await api.delete(`/admin/jobs/${id}`);
    setJobs(jobs.filter((j) => j._id !== id));
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-10">
      <p className="eyebrow mb-1">Admin</p>
      <h1 className="font-display text-3xl mb-6">Manage job postings</h1>

      {loading ? (
        <p className="text-gray-500">Loading…</p>
      ) : (
        <div className="space-y-3">
          {jobs.map((job) => (
            <div key={job._id} className="card p-4 flex items-center justify-between">
              <div>
                <p className="font-medium">{job.title}</p>
                <p className="text-sm text-gray-500">
                  {job.companyName} &middot; posted by {job.recruiter?.name} ({job.recruiter?.email})
                </p>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <span className={job.status === "Open" ? "text-forest-500" : "text-status-rejected"}>
                  {job.status}
                </span>
                <button onClick={() => remove(job._id)} className="text-status-rejected font-medium">
                  Remove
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
