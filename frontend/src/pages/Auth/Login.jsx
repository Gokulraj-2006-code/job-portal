import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const user = await login(form.email, form.password);
      if (user.role === "jobseeker") navigate("/seeker/dashboard");
      else if (user.role === "recruiter") navigate("/recruiter/dashboard");
      else navigate("/admin/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed. Check your credentials.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-md mx-auto px-6 py-16">
      <p className="eyebrow mb-2">Welcome back</p>
      <h1 className="font-display text-3xl mb-8">Log in to Bridge</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="text-sm font-medium block mb-1">Email</label>
          <input
            type="email"
            required
            className="w-full border border-border rounded-md px-3 py-2 focus:border-forest-400"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
        </div>
        <div>
          <label className="text-sm font-medium block mb-1">Password</label>
          <input
            type="password"
            required
            className="w-full border border-border rounded-md px-3 py-2 focus:border-forest-400"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />
        </div>

        {error && <p className="text-status-rejected text-sm">{error}</p>}

        <button
          type="submit"
          disabled={submitting}
          className="w-full bg-forest-500 text-white py-2.5 rounded-md hover:bg-forest-600 transition-colors disabled:opacity-60"
        >
          {submitting ? "Logging in…" : "Log in"}
        </button>
      </form>

      <p className="text-sm text-gray-600 mt-6">
        New to Bridge?{" "}
        <Link to="/register" className="text-forest-500 font-medium">
          Create an account
        </Link>
      </p>
    </div>
  );
};

export default Login;
