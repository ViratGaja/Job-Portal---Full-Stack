import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axiosInstance from "../api/axiosInstance";
import InputField from "../components/common/InputField";
import DataTable from "../components/common/DataTable";

const initialFormState = {
  title: "",
  company: "",
  location: "",
  experience: "",
  salary: "",
  description: "",
};

const navItems = [
  { id: "overview", label: "Overview", icon: "📊" },
  { id: "post", label: "Post a Job", icon: "➕" },
  { id: "manage", label: "Manage Jobs", icon: "🗂️" },
  { id: "messages", label: "Messages", icon: "✉️" },
];

const Dashboard = () => {
  const navigate = useNavigate();
  const isAdmin = localStorage.getItem("is_staff") === "true";

  const visibleNavItems = isAdmin
    ? navItems
    : navItems.filter((item) => item.id !== "post" && item.id !== "messages");

  const [activeTab, setActiveTab] = useState("overview");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [jobs, setJobs] = useState([]);
  const [messages, setMessages] = useState([]);
  const [formData, setFormData] = useState(initialFormState);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });

  const fetchJobs = async () => {
    try {
      const res = await axiosInstance.get("jobs/");
      setJobs(res.data);
    } catch (err) {
      setMessage({ type: "error", text: "Failed to load jobs." });
    } finally {
      setLoading(false);
    }
  };

  const fetchMessages = async () => {
    if (!isAdmin) return;
    try {
      const res = await axiosInstance.get("contact/");
      setMessages(res.data);
    } catch (err) {
      console.error("Failed to load messages:", err);
    }
  };

  useEffect(() => {
    fetchJobs();
    fetchMessages();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    localStorage.removeItem("username");
    localStorage.removeItem("is_staff");
    navigate("/login");
  };

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    setMobileMenuOpen(false);
    if (tabId !== "post") {
      setMessage({ type: "", text: "" });
    }
  };

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const resetForm = () => {
    setFormData(initialFormState);
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setMessage({ type: "", text: "" });

    try {
      if (editingId) {
        await axiosInstance.put(`jobs/${editingId}/`, formData);
        setMessage({ type: "success", text: "Job updated successfully!" });
      } else {
        await axiosInstance.post("jobs/", formData);
        setMessage({ type: "success", text: "Job added successfully!" });
      }
      resetForm();
      await fetchJobs();
      setActiveTab("manage");
    } catch (err) {
      setMessage({
        type: "error",
        text: "Failed to save job. Make sure you are logged in.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleEdit = (job) => {
    setEditingId(job.id);
    setFormData({
      title: job.title,
      company: job.company,
      location: job.location,
      experience: job.experience,
      salary: job.salary,
      description: job.description,
    });
    setMessage({ type: "", text: "" });
    setActiveTab("post");
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this job?")) return;

    try {
      await axiosInstance.delete(`jobs/${id}/`);
      setMessage({ type: "success", text: "Job deleted successfully!" });
      fetchJobs();
    } catch (err) {
      setMessage({ type: "error", text: "Failed to delete job." });
    }
  };

  const handleDeleteMessage = async (id) => {
    if (!window.confirm("Delete this message?")) return;

    try {
      await axiosInstance.delete(`contact/${id}/`);
      setMessage({ type: "success", text: "Message deleted successfully!" });
      fetchMessages();
    } catch (err) {
      setMessage({ type: "error", text: "Failed to delete message." });
    }
  };

  const columns = [
    { key: "title", label: "Job Title" },
    { key: "company", label: "Company" },
    { key: "location", label: "Location" },
    { key: "experience", label: "Experience" },
    {
      key: "salary",
      label: "Salary",
      render: (row) => (
        <span className="inline-flex bg-emerald-50 text-emerald-700 text-xs font-semibold px-2.5 py-1 rounded-full">
          {row.salary}
        </span>
      ),
    },
  ];

  const messageColumns = [
    { key: "name", label: "Name" },
    { key: "email", label: "Email" },
    { key: "subject", label: "Subject" },
    { key: "message", label: "Message" },
  ];

  // Derived stats for Overview cards
  const uniqueCompanies = new Set(jobs.map((j) => j.company.toLowerCase()))
    .size;
  const uniqueLocations = new Set(jobs.map((j) => j.location.toLowerCase()))
    .size;

  const activeTitle =
    activeTab === "overview"
      ? "Dashboard Overview"
      : activeTab === "post"
        ? editingId
          ? "Edit Job"
          : "Post a New Job"
        : activeTab === "messages"
          ? "Contact Messages"
          : "Manage Jobs";

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Mobile Sidebar Overlay */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-30 lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Left Sidebar Navigation */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-40 w-64 bg-slate-900 text-slate-300 flex flex-col justify-between transform transition-transform duration-200 ${
          mobileMenuOpen
            ? "translate-x-0"
            : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div>
          {/* Brand */}
          <div className="h-16 px-6 flex items-center gap-2.5 border-b border-slate-800">
            <span className="w-8 h-8 rounded-lg bg-blue-600 text-white font-bold flex items-center justify-center text-sm">
              JP
            </span>
            <span className="text-lg font-bold text-white tracking-tight">
              Job<span className="text-blue-400">Admin</span>
            </span>
          </div>

          {/* Navigation Links */}
          <nav className="p-4 space-y-1.5">
            {visibleNavItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleTabChange(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                    isActive
                      ? "bg-blue-600 text-white shadow-sm"
                      : "text-slate-300 hover:bg-slate-800 hover:text-white"
                  }`}
                >
                  <span>{item.icon}</span>
                  <span>
                    {item.id === "post" && editingId ? "Edit Job" : item.label}
                  </span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Sidebar Actions */}
        <div className="p-4 border-t border-slate-800 space-y-1.5">
          {/* <Link
            to="/"
            className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium text-slate-300 hover:bg-slate-800 hover:text-white transition-colors"
          >
            <span>🌐</span>
            <span>View Live Site</span>
          </Link> */}
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-colors cursor-pointer"
          >
            <span>🚪</span>
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Right Side Main Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header Bar */}
        <header className="h-16 bg-white border-b border-gray-200 px-4 sm:px-8 flex items-center justify-between sticky top-0 z-20">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100 cursor-pointer"
              aria-label="Open menu"
            >
              ☰
            </button>
            <h1 className="text-lg sm:text-xl font-bold text-gray-900">
              {activeTitle}
            </h1>
          </div>

          {isAdmin && (
            <button
              type="button"
              onClick={() => {
                resetForm();
                handleTabChange("post");
              }}
              className="bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-medium px-4 py-2 rounded-lg transition-colors cursor-pointer"
            >
              + New Job
            </button>
          )}
        </header>

        {/* Scrollable Content Panel */}
        <main className="flex-1 p-4 sm:p-8 max-w-6xl w-full mx-auto space-y-6">
          {/* Status Alert */}
          {message.text && (
            <div
              className={`p-3.5 rounded-xl text-sm border flex items-center justify-between ${
                message.type === "success"
                  ? "bg-emerald-50 border-emerald-200 text-emerald-700"
                  : "bg-red-50 border-red-200 text-red-700"
              }`}
            >
              <span>{message.text}</span>
              <button
                type="button"
                onClick={() => setMessage({ type: "", text: "" })}
                className="text-xs font-semibold opacity-70 hover:opacity-100 cursor-pointer"
              >
                ✕
              </button>
            </div>
          )}

          {/* TAB 1: Overview */}
          {activeTab === "overview" && (
            <div className="space-y-6">
              {/* Summary Stat Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
                  <p className="text-xs font-medium text-gray-400 uppercase tracking-wider">
                    Total Open Jobs
                  </p>
                  <p className="text-3xl font-bold text-blue-600 mt-2">
                    {loading ? "..." : jobs.length}
                  </p>
                </div>
                <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
                  <p className="text-xs font-medium text-gray-400 uppercase tracking-wider">
                    Active Companies
                  </p>
                  <p className="text-3xl font-bold text-gray-900 mt-2">
                    {loading ? "..." : uniqueCompanies}
                  </p>
                </div>
                <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
                  <p className="text-xs font-medium text-gray-400 uppercase tracking-wider">
                    Locations Covered
                  </p>
                  <p className="text-3xl font-bold text-emerald-600 mt-2">
                    {loading ? "..." : uniqueLocations}
                  </p>
                </div>
              </div>

              {/* Recent Jobs Preview */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-base font-semibold text-gray-900">
                    Recently Posted Jobs
                  </h2>
                  <button
                    type="button"
                    onClick={() => handleTabChange("manage")}
                    className="text-xs font-semibold text-blue-600 hover:text-blue-700 cursor-pointer"
                  >
                    Manage all →
                  </button>
                </div>

                {loading ? (
                  <p className="text-sm text-gray-500">Loading jobs...</p>
                ) : (
                  <DataTable
                    columns={columns}
                    data={jobs.slice(0, 5)}
                    onEdit={isAdmin ? handleEdit : undefined}
                    onDelete={isAdmin ? handleDelete : undefined}
                    emptyMessage="No jobs posted yet. Click '+ New Job' to add one!"
                  />
                )}
              </div>
            </div>
          )}

          {/* TAB 2: Post / Edit Job Form */}
          {activeTab === "post" && (
            <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-6 sm:p-8">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-lg font-semibold text-gray-900">
                    {editingId ? "Update Job Details" : "Create a Job Listing"}
                  </h2>
                  <p className="text-xs text-gray-500 mt-0.5">
                    Fill in all required fields to publish this role to the
                    portal.
                  </p>
                </div>
                {editingId && (
                  <button
                    type="button"
                    onClick={() => {
                      resetForm();
                      handleTabChange("manage");
                    }}
                    className="text-xs font-medium text-gray-500 hover:text-gray-800 cursor-pointer"
                  >
                    Cancel Editing
                  </button>
                )}
              </div>

              <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6">
                  <InputField
                    label="Job Title"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    placeholder="e.g. React Frontend Developer"
                    required
                  />
                  <InputField
                    label="Company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    placeholder="e.g. Company Name"
                    required
                  />
                  <InputField
                    label="Location"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    placeholder="e.g. Bengaluru"
                    required
                  />
                  <InputField
                    label="Experience"
                    name="experience"
                    value={formData.experience}
                    onChange={handleChange}
                    placeholder="e.g. 2-4 years"
                    required
                  />
                  <InputField
                    label="Salary"
                    name="salary"
                    value={formData.salary}
                    onChange={handleChange}
                    placeholder="e.g. 8-12 LPA"
                    required
                  />
                </div>

                <div className="mb-5">
                  <label
                    htmlFor="description"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Job Description <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="description"
                    name="description"
                    rows="5"
                    value={formData.description}
                    onChange={handleChange}
                    required
                    placeholder="Describe responsibilities, required skills, and benefits..."
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition"
                  />
                </div>

                <div className="flex items-center gap-3">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white text-sm font-medium px-6 py-2.5 rounded-lg transition-colors cursor-pointer"
                  >
                    {submitting
                      ? "Saving..."
                      : editingId
                        ? "Update Job"
                        : "Publish Job"}
                  </button>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-medium px-5 py-2.5 rounded-lg transition-colors cursor-pointer"
                  >
                    Clear Form
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* TAB 3: Manage Jobs Table */}
          {activeTab === "manage" && (
            <div>
              {loading ? (
                <p className="text-sm text-gray-500">Loading jobs table...</p>
              ) : (
                <DataTable
                  columns={columns}
                  data={jobs}
                  onEdit={isAdmin ? handleEdit : undefined}
                  onDelete={isAdmin ? handleDelete : undefined}
                  emptyMessage="No jobs posted yet. Click '+ New Job' to add your first listing!"
                />
              )}
            </div>
          )}

          {/* TAB 4: Contact Messages (Admin Only) */}
          {activeTab === "messages" && isAdmin && (
            <DataTable
              columns={messageColumns}
              data={messages}
              onDelete={handleDeleteMessage}
              emptyMessage="No contact messages yet."
            />
          )}
        </main>
      </div>
    </div>
  );
};

export default Dashboard;