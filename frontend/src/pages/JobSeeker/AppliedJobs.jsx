import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../api/axios";
import StatusRail from "../../components/StatusRail";

const AppliedJobs = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/applications/mine")
      .then(({ data }) => setApplications(data))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-4xl mx-auto px-6 py-10">
      <p className="eyebrow mb-1">Application tracking</p>
      <h1 className="font-display text-3xl mb-8">Your applications</h1>

      {loading ? (
        <p className="text-gray-500">Loading…</p>
      ) : applications.length === 0 ? (
        <p className="text-gray-500">
          No applications yet. <Link to="/jobs" className="text-forest-500">Browse open roles.</Link>
        </p>
      ) : (
        <div className="space-y-4">
          {applications.map((app) => (
            <div key={app._id} className="card p-5">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <Link to={`/jobs/${app.job?._id}`} className="font-medium hover:text-forest-500">
                    {app.job?.title}
                  </Link>
                  <p className="text-sm text-gray-500">
                    {app.job?.companyName} &middot; {app.job?.location}
                  </p>
                </div>
                <span className="eyebrow">
                  Applied {new Date(app.createdAt).toLocaleDateString()}
                </span>
              </div>
              <StatusRail status={app.status} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AppliedJobs;
