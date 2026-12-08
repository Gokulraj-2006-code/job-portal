import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../api/axios";
import { useAuth } from "../../context/AuthContext";

const Dashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);

  useEffect(() => {
    api.get("/recruiter/dashboard").then(({ data }) => setStats(data));
  }, []);

  return (
    <div className="max-w-5xl mx-auto px-6 py-10">
      <p className="eyebrow mb-1">Recruiter dashboard</p>
      <h1 className="font-display text-3xl mb-8">Welcome back, {user.name.split(" ")[0]}</h1>

      {stats && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          <div className="card p-4">
            <p className="eyebrow">Open jobs</p>
            <p className="font-display text-3xl mt-1">{stats.openJobs}</p>
          </div>
          <div className="card p-4">
            <p className="eyebrow">Total postings</p>
            <p className="font-display text-3xl mt-1">{stats.totalJobs}</p>
          </div>
          <div className="card p-4">
            <p className="eyebrow">Applicants</p>
            <p className="font-display text-3xl mt-1">{stats.totalApplicants}</p>
          </div>
          <div className="card p-4">
            <p className="eyebrow">Selected</p>
            <p className="font-display text-3xl mt-1">{stats.statusCounts?.Selected || 0}</p>
          </div>
        </div>
      )}

      <div className="flex gap-3">
        <Link
          to="/recruiter/jobs/new"
          className="bg-forest-500 text-white px-5 py-2.5 rounded-md hover:bg-forest-600 transition-colors"
        >
          Post a new job
        </Link>
        <Link
          to="/recruiter/jobs"
          className="border border-border px-5 py-2.5 rounded-md hover:border-forest-400 transition-colors"
        >
          Manage postings
        </Link>
        <Link
          to="/recruiter/profile"
          className="border border-border px-5 py-2.5 rounded-md hover:border-forest-400 transition-colors"
        >
          Company profile
        </Link>
      </div>
    </div>
  );
};

export default Dashboard;
