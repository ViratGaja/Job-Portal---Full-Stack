import { useEffect, useState } from "react";
import axiosInstance from "../api/axiosInstance";
import JobCard from "../components/common/JobCard";

const JobList = () => {
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const res = await axiosInstance.get("jobs/");
        setJobs(res.data);
      } catch (err) {
        setError("Failed to load jobs. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, []);

  // Build unique location options dynamically from live data
  const locations = [
    "All",
    ...new Set(jobs.map((job) => job.location.trim()).filter(Boolean)),
  ];

  const filteredJobs = jobs.filter((job) => {
    const query = search.toLowerCase();
    const matchesSearch =
      job.title.toLowerCase().includes(query) ||
      job.company.toLowerCase().includes(query) ||
      job.location.toLowerCase().includes(query);

    const matchesLocation =
      selectedLocation === "All" ||
      job.location.toLowerCase() === selectedLocation.toLowerCase();

    return matchesSearch && matchesLocation;
  });

  const clearFilters = () => {
    setSearch("");
    setSelectedLocation("All");
  };

  const hasActiveFilters = search.trim() !== "" || selectedLocation !== "All";

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gray-50">
      {/* 1. Gradient Hero Header */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 text-white">
        <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-blue-400/30 blur-3xl animate-float-slow pointer-events-none" />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-16 relative z-10 text-center">
          <span className="inline-block bg-white/15 backdrop-blur-sm text-xs font-semibold px-3.5 py-1.5 rounded-full mb-4">
            {loading ? "Loading..." : `${jobs.length} Open Positions`}
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Explore Career Opportunities
          </h1>
          <p className="text-sm sm:text-base text-blue-100 mt-3 max-w-xl mx-auto">
            Filter live listings by role, company, or location and click{" "}
            <span className="font-semibold text-white">See More</span> for full
            details.
          </p>
        </div>
      </section>

      {/* 2. Search & Location Filter Bar */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 -mt-7 relative z-20">
        <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-4 flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 text-sm">
              🔍
            </span>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by job title, company, or keyword..."
              className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition"
            />
          </div>

          <select
            value={selectedLocation}
            onChange={(e) => setSelectedLocation(e.target.value)}
            className="w-full md:w-52 px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-700 outline-none focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition cursor-pointer"
          >
            {locations.map((loc) => (
              <option key={loc} value={loc}>
                {loc === "All" ? "All Locations" : `📍 ${loc}`}
              </option>
            ))}
          </select>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="px-4 py-2.5 text-sm font-medium text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-xl transition-colors cursor-pointer shrink-0"
            >
              Clear
            </button>
          )}
        </div>
      </section>

      {/* 3. Main Content Area */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
        {!loading && !error && (
          <div className="flex items-center justify-between mb-6">
            <p className="text-sm text-gray-500">
              Showing{" "}
              <span className="font-semibold text-gray-900">
                {filteredJobs.length}
              </span>{" "}
              of{" "}
              <span className="font-semibold text-gray-900">{jobs.length}</span>{" "}
              jobs
            </p>
          </div>
        )}

        {/* Loading Skeletons */}
        {loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="bg-white border border-gray-200 rounded-2xl p-6 h-56 animate-pulse"
              >
                <div className="h-5 bg-gray-200 rounded w-3/4 mb-3"></div>
                <div className="h-4 bg-gray-100 rounded w-1/3 mb-6"></div>
                <div className="flex gap-2 mb-6">
                  <div className="h-6 bg-gray-100 rounded-full w-20"></div>
                  <div className="h-6 bg-gray-100 rounded-full w-20"></div>
                </div>
                <div className="h-4 bg-gray-100 rounded w-full"></div>
              </div>
            ))}
          </div>
        )}

        {/* Error State */}
        {!loading && error && (
          <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-sm text-red-700">
            {error}
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && filteredJobs.length === 0 && (
          <div className="bg-white border border-gray-200 rounded-2xl p-12 text-center">
            <p className="text-3xl mb-3">🔎</p>
            <p className="text-gray-800 font-semibold">No matching jobs found</p>
            <p className="text-sm text-gray-400 mt-1 mb-5">
              {hasActiveFilters
                ? "Try adjusting your search or location filter."
                : "Check back soon or post a new role from the Dashboard."}
            </p>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-5 py-2.5 rounded-lg transition-colors cursor-pointer"
              >
                Reset Filters
              </button>
            )}
          </div>
        )}

        {/* Job Cards Grid */}
        {!loading && !error && filteredJobs.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredJobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default JobList;