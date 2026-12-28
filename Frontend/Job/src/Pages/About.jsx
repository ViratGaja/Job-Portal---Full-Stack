import { Link } from "react-router-dom";

const values = [
  {
    icon: "🎯",
    title: "Clarity First",
    desc: "Every job listing highlights salary, experience, and location upfront—no guesswork.",
  },
  {
    icon: "⚡",
    title: "Speed & Simplicity",
    desc: "Built for fast browsing, instant search filtering, and effortless job management.",
  },
  {
    icon: "🔒",
    title: "Secure by Design",
    desc: "JWT authentication protects all recruiter actions behind a dedicated dashboard.",
  },
  {
    icon: "🤝",
    title: "Built for People",
    desc: "A clean, responsive interface that feels intuitive for both candidates and teams.",
  },
];

const stats = [
  { value: "100%", label: "Transparent Listings" },
  { value: "24/7", label: "Live Portal Access" },
  { value: "JWT", label: "Protected Admin Panel" },
  { value: "REST", label: "Scalable API Backend" },
];

const About = () => {
  return (
    <div className="bg-gray-50">
      {/* 1. Hero Header */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 text-white">
        <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-blue-400/30 blur-3xl animate-float-slow pointer-events-none" />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20 relative z-10 text-center">
          <span className="inline-block bg-white/15 backdrop-blur-sm text-xs font-semibold px-3.5 py-1.5 rounded-full mb-4">
            About JobPortal
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight max-w-3xl mx-auto leading-tight">
            Making hiring simpler, clearer, and more human
          </h1>
          <p className="text-sm sm:text-base text-blue-100 mt-4 max-w-2xl mx-auto leading-relaxed">
            JobPortal is a full-stack recruitment platform designed to bridge
            the gap between talented candidates and growing teams with clean
            design and reliable technology.
          </p>
        </div>
      </section>

      {/* 2. Stats Bar */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 -mt-8 relative z-20">
        <div className="bg-white border border-gray-200 rounded-2xl shadow-sm grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-gray-100">
          {stats.map((item) => (
            <div key={item.label} className="p-6 text-center">
              <p className="text-2xl font-bold text-blue-600">{item.value}</p>
              <p className="text-xs font-medium text-gray-500 mt-1 uppercase tracking-wider">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Mission Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div>
            <span className="text-xs font-semibold text-blue-600 uppercase tracking-wider">
              Our Mission
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mt-2">
              Connecting the right talent with the right opportunity
            </h2>
            <p className="text-sm text-gray-600 mt-4 leading-relaxed">
              We believe job searching shouldn&apos;t feel cluttered or confusing.
              JobPortal strips away unnecessary noise and focuses on what
              matters: clear role descriptions, upfront compensation, and a
              smooth dashboard for recruiters to keep every listing up to date.
            </p>
            <p className="text-sm text-gray-600 mt-3 leading-relaxed">
              Whether you are exploring your next frontend or backend role, or
              managing open positions for your team, everything is built to work
              seamlessly from start to finish.
            </p>
          </div>

          <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm space-y-5">
            <h3 className="text-base font-semibold text-gray-900">
              Platform Architecture
            </h3>
            <div className="bg-blue-50/70 border border-blue-100 rounded-xl p-4">
              <p className="text-sm font-semibold text-blue-900">Frontend Stack</p>
              <p className="text-xs text-blue-700 mt-1">
                React (Vite), Tailwind CSS, React Router, and Axios with
                reusable common components like JobCard, InputField, and
                DataTable.
              </p>
            </div>
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
              <p className="text-sm font-semibold text-slate-900">Backend Stack</p>
              <p className="text-xs text-slate-600 mt-1">
                Django, Django REST Framework, SimpleJWT authentication, and
                PostgreSQL database integration.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Core Values */}
      <section className="bg-white border-y border-gray-200 py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
              What We Stand For
            </h2>
            <p className="text-sm text-gray-500 mt-2">
              The principles behind every page and feature of JobPortal.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map((val) => (
              <div
                key={val.title}
                className="bg-gray-50 border border-gray-100 rounded-2xl p-6 hover:shadow-sm transition-shadow"
              >
                <div className="text-2xl mb-3">{val.icon}</div>
                <h3 className="text-sm font-semibold text-gray-900">
                  {val.title}
                </h3>
                <p className="text-xs text-gray-500 mt-1.5 leading-relaxed">
                  {val.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CTA Banner */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <div className="bg-gradient-to-r from-slate-900 to-blue-900 rounded-2xl p-8 sm:p-12 text-white flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl font-bold">Ready to explore open roles?</h2>
            <p className="text-sm text-slate-300 mt-2 max-w-lg">
              Browse live opportunities updated straight from our recruiter
              dashboard, or get in touch with our team.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0 w-full md:w-auto">
            <Link
              to="/jobs"
              className="inline-flex justify-center items-center bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold px-6 py-3 rounded-xl transition-colors"
            >
              Browse Jobs →
            </Link>
            <Link
              to="/contact"
              className="inline-flex justify-center items-center bg-white/10 hover:bg-white/20 text-white border border-white/25 text-sm font-medium px-6 py-3 rounded-xl transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;