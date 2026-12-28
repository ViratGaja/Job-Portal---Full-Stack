import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import axiosInstance from "../api/axiosInstance";

const JobDetail = () => {
  const { id } = useParams();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const fetchJob = async () => {
      try {
        const res = await axiosInstance.get(`jobs/${id}/`);
        setJob(res.data);
      } catch (err) {
        setError("Job not found or failed to load.");
      } finally {
        setLoading(false);
      }
    };

    fetchJob();
  }, [id]);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (loading) {
    return (
      <div className="min-h-[calc(100vh-4rem)] bg-gray-50 flex items-center justify-center">
        <p className="text-sm text-gray-500">Loading job details...</p>
      </div>
    );
  }

  if (error || !job) {
    return (
      <div className="min-h-[calc(100vh-4rem)] bg-gray-50 py-16 px-4 text-center">
        <p className="text-red-600 font-medium mb-4">{error}</p>
        <Link
          to="/jobs"
          className="inline-flex items-center text-sm font-medium text-blue-600 hover:text-blue-700"
        >
          ← Back to Jobs
        </Link>
      </div>
    );
  }

  const companyInitial = job.company
    ? job.company.trim().charAt(0).toUpperCase()
    : "J";

  const postedDate = job.created_at
    ? new Date(job.created_at).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : "Recently posted";

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gray-50 py-10 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-xs sm:text-sm text-gray-500 mb-6 flex-wrap">
          <Link to="/" className="hover:text-blue-600 transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link to="/jobs" className="hover:text-blue-600 transition-colors">
            Jobs
          </Link>
          <span>/</span>
          <span className="text-gray-900 font-medium truncate max-w-xs">
            {job.title}
          </span>
        </nav>

        {/* Two-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          {/* Left Column: Main Job Details */}
          <div className="lg:col-span-2 bg-white border border-gray-200 rounded-2xl shadow-sm p-6 sm:p-8 overflow-hidden">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b border-gray-100">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-blue-600 text-white font-bold text-lg flex items-center justify-center shrink-0">
                  {companyInitial}
                </div>
                <div>
                  <span className="inline-block bg-blue-50 text-blue-700 text-xs font-semibold px-2.5 py-0.5 rounded-full mb-2">
                    Open Position
                  </span>
                  <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 leading-tight">
                    {job.title}
                  </h1>
                  <p className="text-sm font-medium text-blue-600 mt-1">
                    {job.company} • Posted {postedDate}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCopyLink}
                className="self-start text-xs font-medium px-3.5 py-2 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors cursor-pointer shrink-0"
              >
                {copied ? "✓ Link Copied!" : "🔗 Share Job"}
              </button>
            </div>

            {/* Quick Pills */}
            <div className="flex flex-wrap gap-2.5 py-5 border-b border-gray-100">
              <span className="inline-flex items-center bg-gray-100 text-gray-700 text-xs font-medium px-3 py-1.5 rounded-full">
                📍 {job.location}
              </span>
              <span className="inline-flex items-center bg-gray-100 text-gray-700 text-xs font-medium px-3 py-1.5 rounded-full">
                💼 {job.experience}
              </span>
              <span className="inline-flex items-center bg-emerald-50 text-emerald-700 text-xs font-semibold px-3 py-1.5 rounded-full">
                💰 {job.salary}
              </span>
            </div>

            {/* Full Description */}
            <div className="pt-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-3">
                Job Description
              </h2>
              <p className="text-sm text-gray-600 leading-relaxed whitespace-pre-line break-words">
                {job.description}
              </p>
            </div>
          </div>

          {/* Right Column: Sticky Action & Summary Sidebar */}
          <aside className="space-y-4 lg:sticky lg:top-24">
            <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-6">
              <h3 className="text-base font-semibold text-gray-900 mb-4">
                Job Summary
              </h3>

              <div className="space-y-3.5 text-sm">
                <div className="flex justify-between gap-2 pb-3 border-b border-gray-100">
                  <span className="text-gray-500">Company</span>
                  <span className="font-medium text-gray-900 text-right">
                    {job.company}
                  </span>
                </div>
                <div className="flex justify-between gap-2 pb-3 border-b border-gray-100">
                  <span className="text-gray-500">Location</span>
                  <span className="font-medium text-gray-900 text-right">
                    {job.location}
                  </span>
                </div>
                <div className="flex justify-between gap-2 pb-3 border-b border-gray-100">
                  <span className="text-gray-500">Experience</span>
                  <span className="font-medium text-gray-900 text-right">
                    {job.experience}
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-gray-500">Salary</span>
                  <span className="font-semibold text-emerald-700 text-right">
                    {job.salary}
                  </span>
                </div>
              </div>

              <div className="mt-6 space-y-2.5">
                <Link
                  to="/contact"
                  className="w-full inline-flex justify-center items-center bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold py-2.5 rounded-xl transition-colors"
                >
                  Apply Now →
                </Link>
                <Link
                  to="/jobs"
                  className="w-full inline-flex justify-center items-center bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-medium py-2.5 rounded-xl transition-colors"
                >
                  Browse More Jobs
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default JobDetail; 