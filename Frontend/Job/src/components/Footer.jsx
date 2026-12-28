import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-auto">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Brand Column */}
        <div>
          <Link to="/" className="flex items-center gap-2 mb-3">
            <span className="w-8 h-8 rounded-lg bg-blue-600 text-white font-bold flex items-center justify-center text-sm">
              JP
            </span>
            <span className="text-lg font-bold text-white tracking-tight">
              Job<span className="text-blue-400">Portal</span>
            </span>
          </Link>
          <p className="text-sm text-gray-400 leading-relaxed max-w-xs">
            Connecting skilled candidates with growing teams through a clean,
            modern recruitment platform.
          </p>
        </div>

        {/* Quick Links Column */}
        <div>
          <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-3">
            Quick Links
          </h4>
          <ul className="space-y-2 text-sm">
            <li>
              <Link to="/" className="hover:text-white transition-colors">
                Home
              </Link>
            </li>
            <li>
              <Link to="/jobs" className="hover:text-white transition-colors">
                Browse Jobs
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-white transition-colors">
                About Us
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-white transition-colors">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* Recruiters Column */}
        <div>
          <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-3">
            For Recruiters
          </h4>
          <ul className="space-y-2 text-sm">
            <li>
              <Link to="/login" className="hover:text-white transition-colors">
                Recruiter Login
              </Link>
            </li>
            <li>
              <Link
                to="/dashboard"
                className="hover:text-white transition-colors"
              >
                Dashboard
              </Link>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-gray-500">
          <p>© {new Date().getFullYear()} JobPortal. All rights reserved.</p>
          <p>Built with React & Django REST Framework</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;