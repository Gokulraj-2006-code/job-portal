import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const dashboardLink =
    user?.role === "jobseeker"
      ? "/seeker/dashboard"
      : user?.role === "recruiter"
      ? "/recruiter/dashboard"
      : user?.role === "admin"
      ? "/admin/dashboard"
      : "/";

  return (
    <header className="border-b border-border bg-paper/95 backdrop-blur sticky top-0 z-30">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="font-display text-2xl text-forest-600 tracking-tight">
          Bridge
        </Link>

        <nav className="flex items-center gap-6 font-body text-sm">
          <Link to="/jobs" className="hover:text-forest-500 transition-colors">
            Browse jobs
          </Link>

          {!user && (
            <>
              <Link to="/login" className="hover:text-forest-500 transition-colors">
                Log in
              </Link>
              <Link
                to="/register"
                className="bg-forest-500 text-white px-4 py-2 rounded-md hover:bg-forest-600 transition-colors"
              >
                Get started
              </Link>
            </>
          )}

          {user && (
            <>
              <Link to={dashboardLink} className="hover:text-forest-500 transition-colors">
                Dashboard
              </Link>
              <span className="eyebrow hidden sm:inline">{user.role}</span>
              <button
                onClick={handleLogout}
                className="text-status-rejected hover:opacity-70 transition-opacity"
              >
                Log out
              </button>
            </>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
