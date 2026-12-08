import { useEffect, useState } from "react";
import api from "../api/axios";
import JobCard from "../components/JobCard";

const JOB_TYPES = ["Full-time", "Part-time", "Internship", "Contract", "Remote"];

const JobSearch = () => {
  const [filters, setFilters] = useState({
    keyword: "",
    location: "",
    jobType: "",
    minExperience: "",
    maxExperience: "",
  });
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const fetchJobs = async (targetPage = 1) => {
    setLoading(true);
    try {
      const params = { ...filters, page: targetPage, limit: 9 };
      Object.keys(params).forEach((k) => !params[k] && delete params[k]);
      const { data } = await api.get("/jobs", { params });
      setJobs(data.jobs);
      setTotalPages(data.totalPages);
      setPage(data.page);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs(1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchJobs(1);
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <h1 className="font-display text-3xl mb-6">Browse open roles</h1>

      <form onSubmit={handleSearch} className="card p-4 grid md:grid-cols-5 gap-3 mb-8">
        <input
          placeholder="Title, skill, or company"
          className="border border-border rounded-md px-3 py-2 md:col-span-2"
          value={filters.keyword}
          onChange={(e) => setFilters({ ...filters, keyword: e.target.value })}
        />
        <input
          placeholder="Location"
          className="border border-border rounded-md px-3 py-2"
          value={filters.location}
          onChange={(e) => setFilters({ ...filters, location: e.target.value })}
        />
        <select
          className="border border-border rounded-md px-3 py-2"
          value={filters.jobType}
          onChange={(e) => setFilters({ ...filters, jobType: e.target.value })}
        >
          <option value="">Any type</option>
          {JOB_TYPES.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
        <button className="bg-forest-500 text-white rounded-md px-4 py-2 hover:bg-forest-600 transition-colors">
          Search
        </button>

        <input
          type="number"
          min="0"
          placeholder="Min years exp."
          className="border border-border rounded-md px-3 py-2"
          value={filters.minExperience}
          onChange={(e) => setFilters({ ...filters, minExperience: e.target.value })}
        />
        <input
          type="number"
          min="0"
          placeholder="Max years exp."
          className="border border-border rounded-md px-3 py-2"
          value={filters.maxExperience}
          onChange={(e) => setFilters({ ...filters, maxExperience: e.target.value })}
        />
      </form>

      {loading ? (
        <p className="text-gray-500">Loading jobs…</p>
      ) : jobs.length === 0 ? (
        <p className="text-gray-500">No jobs match those filters yet. Try widening your search.</p>
      ) : (
        <>
          <div className="grid md:grid-cols-3 gap-4">
            {jobs.map((job) => (
              <JobCard key={job._id} job={job} />
            ))}
          </div>

          {totalPages > 1 && (
            <div className="flex justify-center gap-2 mt-8">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                <button
                  key={p}
                  onClick={() => fetchJobs(p)}
                  className={`w-9 h-9 rounded-md text-sm ${
                    p === page ? "bg-forest-500 text-white" : "border border-border"
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default JobSearch;
