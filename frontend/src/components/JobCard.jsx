import { Link } from "react-router-dom";

const JobCard = ({ job }) => {
  return (
    <Link
      to={`/jobs/${job._id}`}
      className="card block p-5 hover:border-forest-400 hover:shadow-sm transition-all"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="font-display text-lg text-ink">{job.title}</h3>
          <p className="text-sm text-gray-600 mt-0.5">
            {job.companyName} &middot; {job.location}
          </p>
        </div>
        <span className="eyebrow bg-forest-50 text-forest-600 px-2.5 py-1 rounded whitespace-nowrap">
          {job.jobType}
        </span>
      </div>

      {job.skillsRequired?.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mt-3">
          {job.skillsRequired.slice(0, 5).map((skill) => (
            <span
              key={skill}
              className="text-xs bg-amber-50 text-amber-600 px-2 py-0.5 rounded-full"
            >
              {skill}
            </span>
          ))}
        </div>
      )}

      <div className="flex items-center justify-between mt-4 text-sm text-gray-500">
        <span>{job.experienceRequired}+ yrs experience</span>
        {job.salaryRange?.max > 0 && (
          <span className="font-mono text-xs">
            ₹{job.salaryRange.min / 100000}L – ₹{job.salaryRange.max / 100000}L
          </span>
        )}
      </div>
    </Link>
  );
};

export default JobCard;
