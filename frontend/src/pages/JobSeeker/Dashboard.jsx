import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../api/axios";
import StatusRail from "../../components/StatusRail";
import { useAuth } from "../../context/AuthContext";

const Dashboard = () => {
  const { user } = useAuth();
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/applications/mine")
      .then(({ data }) => setApplications(data))
      .finally(() => setLoading(false));
  }, []);

  const counts = applications.reduce(
    (acc, a) => ({ ...acc, [a.status]: (acc[a.status] || 0) + 1 }),
    {}
  );

  return (
    <div className="max-w-5xl mx-auto px-6 py-10">
      <p className="eyebrow mb-1">Job seeker dashboard</p>
      <h1 className="font-display text-3xl mb-8">Welcome back, {user.name.split(" ")[0]}</h1>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        {["Applied", "Shortlisted", "Selected", "Rejected"].map((s) => (
          <div key={s} className="card p-4">
            <p className="eyebrow">{s}</p>
            <p className="font-display text-3xl mt-1">{counts[s] || 0}</p>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between mb-4">
        <h2 className="font-display text-xl">Recent applications</h2>
        <div className="flex gap-3 text-sm">
          <Link to="/seeker/profile" className="text-forest-500 font-medium">
            Edit profile
          </Link>
          <Link to="/jobs" className="text-forest-500 font-medium">
            Browse jobs
          </Link>
        </div>
      </div>

      {loading ? (
        <p className="text-gray-500">Loading…</p>
      ) : applications.length === 0 ? (
        <p className="text-gray-500">
          No applications yet. <Link to="/jobs" className="text-forest-500">Find a role to apply to.</Link>
        </p>
      ) : (
        <div className="space-y-4">
          {applications.slice(0, 5).map((app) => (
            <div key={app._id} className="card p-4">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <p className="font-medium">{app.job?.title}</p>
                  <p className="text-sm text-gray-500">
                    {app.job?.companyName} &middot; {app.job?.location}
                  </p>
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

export default Dashboard;
