import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axiosInstance from "../api/axiosInstance";
import JobCard from "../components/common/JobCard";

const slides = [
  {
    badge: "🚀 Featured Opportunities",
    title: "Find your next career move in tech",
    subtitle:
      "Explore verified openings across engineering, design, and product teams—updated live from our recruiter dashboard.",
    primaryText: "Browse Open Jobs",
    primaryLink: "/jobs",
    secondaryText: "Recruiter Login",
    secondaryLink: "/login",
    bgClass: "from-blue-600 via-blue-700 to-indigo-800",
    glowOne: "bg-blue-400/30",
    glowTwo: "bg-indigo-300/25",
  },
  {
    badge: "✨ For Growing Teams",
    title: "Hire skilled talent faster & smarter",
    subtitle:
      "Post new job openings, edit listings, and manage your recruitment pipeline from one clean dashboard.",
    primaryText: "Go to Dashboard",
    primaryLink: "/dashboard",
    secondaryText: "Learn More",
    secondaryLink: "/about",
    bgClass: "from-slate-800 via-slate-900 to-blue-950",
    glowOne: "bg-sky-400/20",
    glowTwo: "bg-blue-500/20",
  },
  {
    badge: "💼 Simple & Transparent",
    title: "Clear salary, experience & role details",
    subtitle:
      "Every listing shows upfront compensation, location, and requirements so candidates can apply with confidence.",
    primaryText: "Explore Roles",
    primaryLink: "/jobs",
    secondaryText: "Contact Us",
    secondaryLink: "/contact",
    bgClass: "from-emerald-700 via-teal-700 to-cyan-800",
    glowOne: "bg-emerald-300/25",
    glowTwo: "bg-cyan-300/25",
  },
];

const categories = [
  { icon: "💻", name: "Frontend Dev", count: "React, Vue, UI" },
  { icon: "⚙️", name: "Backend Dev", count: "Django, Node, API" },
  { icon: "🎨", name: "UI / UX Design", count: "Figma, Research" },
  { icon: "📊", name: "Data & Analytics", count: "SQL, Python, BI" },
];

const steps = [
  {
    number: "01",
    title: "Browse Open Roles",
    desc: "Filter live job postings by title, company, or location in seconds.",
  },
  {
    number: "02",
    title: "Review Full Details",
    desc: "Click See More on any card to check salary, experience, and requirements.",
  },
  {
    number: "03",
    title: "Apply Directly",
    desc: "Reach out through our contact form and connect with the hiring team.",
  },
];

const highlights = [
  {
    icon: "⚡",
    title: "Real-Time Listings",
    desc: "Jobs added or updated in the dashboard appear instantly on the portal.",
  },
  {
    icon: "🔒",
    title: "JWT Secured Admin",
    desc: "Recruiter actions are protected with token-based authentication.",
  },
  {
    icon: "📱",
    title: "Responsive Design",
    desc: "Clean, readable cards and tables that adapt across mobile and desktop.",
  },
  {
    icon: "🎯",
    title: "Focused Experience",
    desc: "Zero clutter—just the role details candidates actually need.",
  },
];

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  // Auto-advance slider (pauses on hover)
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [isPaused]);

  // Fetch latest jobs from Django backend
  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const res = await axiosInstance.get("jobs/");
        setJobs(res.data);
      } catch (err) {
        console.error("Failed to fetch featured jobs:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchJobs();
  }, []);

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const slide = slides[currentSlide];
  const featuredJobs = jobs.slice(0, 3);

  return (
    <div className="bg-gray-50">
      {/* 1. Animated Hero Slider */}
      <section
        className="relative overflow-hidden"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div
          className={`bg-gradient-to-br ${slide.bgClass} text-white transition-all duration-700 relative`}
        >
          {/* Animated Floating Glows */}
          <div
            className={`absolute -top-20 -right-20 w-80 h-80 rounded-full blur-3xl ${slide.glowOne} animate-float-slow pointer-events-none`}
          />
          <div
            className={`absolute -bottom-24 -left-16 w-72 h-72 rounded-full blur-3xl ${slide.glowTwo} animate-float-slow pointer-events-none`}
            style={{ animationDelay: "1.5s" }}
          />

          {/* Slide Content (key forces animation to replay on slide change) */}
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-20 sm:py-24 relative z-10">
            <div key={currentSlide} className="max-w-2xl animate-fade-slide">
              <span className="inline-block bg-white/15 backdrop-blur-sm text-white text-xs font-semibold px-3.5 py-1.5 rounded-full mb-5">
                {slide.badge}
              </span>
              <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-tight">
                {slide.title}
              </h1>
              <p className="text-sm sm:text-base text-white/85 mt-4 leading-relaxed">
                {slide.subtitle}
              </p>

              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <Link
                  to={slide.primaryLink}
                  className="inline-flex justify-center items-center bg-white text-gray-900 hover:bg-gray-100 hover:scale-[1.02] text-sm font-semibold px-6 py-3 rounded-xl transition-all"
                >
                  {slide.primaryText} →
                </Link>
                <Link
                  to={slide.secondaryLink}
                  className="inline-flex justify-center items-center bg-white/10 hover:bg-white/20 text-white border border-white/30 text-sm font-medium px-6 py-3 rounded-xl transition-all"
                >
                  {slide.secondaryText}
                </Link>
              </div>
            </div>
          </div>

          {/* Left / Right Controls */}
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Previous slide"
            className="hidden sm:flex items-center justify-center w-11 h-11 rounded-full bg-white/15 hover:bg-white/30 hover:scale-105 text-white text-xl absolute left-4 top-1/2 -translate-y-1/2 transition cursor-pointer z-20"
          >
            ‹
          </button>
          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next slide"
            className="hidden sm:flex items-center justify-center w-11 h-11 rounded-full bg-white/15 hover:bg-white/30 hover:scale-105 text-white text-xl absolute right-4 top-1/2 -translate-y-1/2 transition cursor-pointer z-20"
          >
            ›
          </button>

          {/* Indicator Dots */}
          <div className="flex items-center justify-center gap-2 pb-12 relative z-20">
            {slides.map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => setCurrentSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  currentSlide === index
                    ? "w-8 bg-white"
                    : "w-2 bg-white/40 hover:bg-white/75"
                }`}
              />
            ))}
          </div>

          {/* Animated Progress Bar */}
          {!isPaused && (
            <div className="w-full h-1 bg-white/15">
              <div
                key={currentSlide}
                className="h-full bg-white/80 animate-progress"
              />
            </div>
          )}
        </div>
      </section>

      {/* 2. Quick Stats Bar */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 -mt-6 relative z-20">
        <div className="bg-white border border-gray-200 rounded-2xl shadow-sm grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-gray-100">
          <div className="p-6 text-center">
            <p className="text-2xl font-bold text-blue-600">
              {loading ? "..." : jobs.length}
            </p>
            <p className="text-xs font-medium text-gray-500 mt-1 uppercase tracking-wider">
              Live Open Jobs
            </p>
          </div>
          <div className="p-6 text-center">
            <p className="text-2xl font-bold text-gray-900">100%</p>
            <p className="text-xs font-medium text-gray-500 mt-1 uppercase tracking-wider">
              Transparent Details
            </p>
          </div>
          <div className="p-6 text-center">
            <p className="text-2xl font-bold text-emerald-600">JWT</p>
            <p className="text-xs font-medium text-gray-500 mt-1 uppercase tracking-wider">
              Secured Dashboard
            </p>
          </div>
        </div>
      </section>

      {/* 3. Browse by Category */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-16">
        <div className="text-center max-w-xl mx-auto mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
            Explore by Category
          </h2>
          <p className="text-sm text-gray-500 mt-2">
            Discover opportunities across popular career tracks.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {categories.map((cat) => (
            <Link
              key={cat.name}
              to="/jobs"
              className="group bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-md hover:border-blue-300 hover:-translate-y-1 transition-all duration-200"
            >
              <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform">
                {cat.icon}
              </div>
              <h3 className="text-base font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                {cat.name}
              </h3>
              <p className="text-xs text-gray-500 mt-1">{cat.count}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. Featured Jobs Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
              Latest Opportunities
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Fresh roles posted directly from our recruiter dashboard.
            </p>
          </div>
          <Link
            to="/jobs"
            className="text-sm font-semibold text-blue-600 hover:text-blue-700"
          >
            View all jobs →
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="bg-white border border-gray-200 rounded-2xl p-6 h-52 animate-pulse"
              />
            ))}
          </div>
        ) : featuredJobs.length === 0 ? (
          <div className="bg-white border border-gray-200 rounded-2xl p-10 text-center text-sm text-gray-500">
            No jobs posted yet. Log in to the Dashboard to add your first job!
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredJobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        )}
      </section>

      {/* 5. How It Works */}
      <section className="bg-white border-y border-gray-200 py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
              How It Works
            </h2>
            <p className="text-sm text-gray-500 mt-2">
              Three simple steps to go from browsing to applying.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((step) => (
              <div
                key={step.number}
                className="bg-gray-50 border border-gray-100 rounded-2xl p-6 relative"
              >
                <span className="text-3xl font-extrabold text-blue-100">
                  {step.number}
                </span>
                <h3 className="text-base font-semibold text-gray-900 mt-2">
                  {step.title}
                </h3>
                <p className="text-sm text-gray-500 mt-1.5 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Why Choose JobPortal */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <div className="text-center max-w-xl mx-auto mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
            Why JobPortal
          </h2>
          <p className="text-sm text-gray-500 mt-2">
            Built for speed, clarity, and smooth hiring workflows.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {highlights.map((item) => (
            <div
              key={item.title}
              className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm"
            >
              <div className="text-2xl mb-3">{item.icon}</div>
              <h3 className="text-sm font-semibold text-gray-900">
                {item.title}
              </h3>
              <p className="text-xs text-gray-500 mt-1.5 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 7. Recruiter Call-to-Action Banner */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-8 sm:p-12 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm">
          <div>
            <h2 className="text-2xl font-bold">Are you hiring?</h2>
            <p className="text-sm text-blue-100 mt-2 max-w-lg">
              Sign in to the recruiter dashboard to post new jobs, update
              descriptions, and manage all your listings in one place.
            </p>
          </div>
          <Link
            to="/dashboard"
            className="shrink-0 bg-white text-blue-700 hover:bg-blue-50 hover:scale-[1.02] text-sm font-semibold px-6 py-3 rounded-xl transition-all"
          >
            Open Dashboard →
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;