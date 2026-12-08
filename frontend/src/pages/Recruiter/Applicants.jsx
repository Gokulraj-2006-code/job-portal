import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../../api/axios";
import StatusRail from "../../components/StatusRail";

const STATUS_OPTIONS = ["Applied", "Shortlisted", "Selected", "Rejected"];

const Applicants = () => {
  const { jobId } = useParams();
  const [applications, setApplications] = useState([]);
  const [jobTitle, setJobTitle] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get(`/jobs/${jobId}`).then(({ data }) => setJobTitle(data.title));
    api
      .get(`/applications/job/${jobId}`)
      .then(({ data }) => setApplications(data))
      .finally(() => setLoading(false));
  }, [jobId]);

  const updateStatus = async (appId, status) => {
    const { data } = await api.put(`/applications/${appId}/status`, { status });
    setApplications(applications.map((a) => (a._id === appId ? data : a)));
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-10">
      <p className="eyebrow mb-1">
        <Link to="/recruiter/jobs" className="hover:text-forest-500">
          Manage postings
        </Link>{" "}
        / Applicants
      </p>
      <h1 className="font-display text-3xl mb-8">{jobTitle || "Applicants"}</h1>

      {loading ? (
        <p className="text-gray-500">Loading…</p>
      ) : applications.length === 0 ? (
        <p className="text-gray-500">No applicants yet for this role.</p>
      ) : (
        <div className="space-y-4">
          {applications.map((app) => (
            <div key={app._id} className="card p-5">
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <p className="font-medium">{app.applicant?.name}</p>
                  <p className="text-sm text-gray-500">{app.applicant?.email}</p>
                  {app.coverNote && <p className="text-sm text-gray-600 mt-2 italic">"{app.coverNote}"</p>}
                </div>
                <div className="flex flex-col items-end gap-2 flex-shrink-0">
                  {app.resumeSnapshot?.filePath && (
                    <a
                      href={`${import.meta.env.VITE_API_URL?.replace("/api", "") || "http://localhost:5000"}/uploads/resumes/${app.resumeSnapshot.filePath.split(/[\\/]/).pop()}`}
                      target="_blank"
                      rel="noreferrer"
                      className="text-sm text-forest-500 font-medium"
                    >
                      View resume
                    </a>
                  )}
                  <select
                    value={app.status}
                    onChange={(e) => updateStatus(app._id, e.target.value)}
                    className="border border-border rounded-md px-2 py-1 text-sm"
                  >
                    {STATUS_OPTIONS.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <StatusRail status={app.status} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Applicants;
