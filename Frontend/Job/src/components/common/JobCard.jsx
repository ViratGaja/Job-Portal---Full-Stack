import { Link } from "react-router-dom";

const JobCard = ({ job }) => {
  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 flex flex-col justify-between h-full">
      {/* Top Section: Title & Company */}
      <div>
        <div className="flex items-start justify-between gap-3 mb-3">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 leading-snug">
              {job.title}
            </h3>
            <p className="text-sm font-medium text-blue-600 mt-0.5">
              {job.company}
            </p>
          </div>
          <span className="shrink-0 bg-blue-50 text-blue-700 text-xs font-medium px-2.5 py-1 rounded-full">
            Open
          </span>
        </div>

        {/* Middle Section: Quick Info Pills */}
        <div className="flex flex-wrap gap-2 mt-4">
          <span className="inline-flex items-center bg-gray-100 text-gray-700 text-xs font-medium px-3 py-1 rounded-full">
            📍 {job.location}
          </span>
          <span className="inline-flex items-center bg-gray-100 text-gray-700 text-xs font-medium px-3 py-1 rounded-full">
            💼 {job.experience}
          </span>
          <span className="inline-flex items-center bg-emerald-50 text-emerald-700 text-xs font-semibold px-3 py-1 rounded-full">
            💰 {job.salary}
          </span>
        </div>

        {/* Short Description Preview */}
        <p className="text-sm text-gray-500 mt-4 line-clamp-2">
          {job.description}
        </p>
      </div>

      {/* Bottom Section: Action Button */}
      <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between">
        <span className="text-xs text-gray-400">
          {job.created_at
            ? new Date(job.created_at).toLocaleDateString("en-IN", {
                day: "numeric",
                month: "short",
                year: "numeric",
              })
            : "Recently posted"}
        </span>

        <Link
          to={`/jobs/${job.id}`}
          className="inline-flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
        >
          See More
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </div>
  );
};

export default JobCard;