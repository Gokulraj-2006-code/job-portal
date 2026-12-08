import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../api/axios";

const Dashboard = () => {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    api.get("/admin/stats").then(({ data }) => setStats(data));
  }, []);

  return (
    <div className="max-w-5xl mx-auto px-6 py-10">
      <p className="eyebrow mb-1">Admin</p>
      <h1 className="font-display text-3xl mb-8">Platform overview</h1>

      {stats && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          <div className="card p-4">
            <p className="eyebrow">Job seekers</p>
            <p className="font-display text-3xl mt-1">{stats.jobSeekers}</p>
          </div>
          <div className="card p-4">
            <p className="eyebrow">Recruiters</p>
            <p className="font-display text-3xl mt-1">{stats.recruiters}</p>
          </div>
          <div className="card p-4">
            <p className="eyebrow">Job postings</p>
            <p className="font-display text-3xl mt-1">{stats.jobs}</p>
          </div>
          <div className="card p-4">
            <p className="eyebrow">Applications</p>
            <p className="font-display text-3xl mt-1">{stats.applications}</p>
          </div>
        </div>
      )}

      <div className="flex gap-3">
        <Link to="/admin/users" className="border border-border px-5 py-2.5 rounded-md hover:border-forest-400">
          Manage users
        </Link>
        <Link to="/admin/jobs" className="border border-border px-5 py-2.5 rounded-md hover:border-forest-400">
          Manage job postings
        </Link>
      </div>
    </div>
  );
};

export default Dashboard;
