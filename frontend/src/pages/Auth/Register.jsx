import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [role, setRole] = useState("jobseeker");
  const [form, setForm] = useState({ name: "", email: "", password: "", companyName: "" });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const user = await register({ ...form, role });
      navigate(user.role === "jobseeker" ? "/seeker/dashboard" : "/recruiter/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-md mx-auto px-6 py-16">
      <p className="eyebrow mb-2">Join Bridge</p>
      <h1 className="font-display text-3xl mb-8">Create your account</h1>

      <div className="flex gap-2 mb-6 card p-1">
        {["jobseeker", "recruiter"].map((r) => (
          <button
            key={r}
            type="button"
            onClick={() => setRole(r)}
            className={`flex-1 py-2 rounded text-sm font-medium capitalize transition-colors ${
              role === r ? "bg-forest-500 text-white" : "text-gray-600"
            }`}
          >
            {r === "jobseeker" ? "Job seeker" : "Recruiter"}
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="text-sm font-medium block mb-1">Full name</label>
          <input
            required
            className="w-full border border-border rounded-md px-3 py-2 focus:border-forest-400"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
        </div>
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
        {role === "recruiter" && (
          <div>
            <label className="text-sm font-medium block mb-1">Company name</label>
            <input
              required
              className="w-full border border-border rounded-md px-3 py-2 focus:border-forest-400"
              value={form.companyName}
              onChange={(e) => setForm({ ...form, companyName: e.target.value })}
            />
          </div>
        )}
        <div>
          <label className="text-sm font-medium block mb-1">Password</label>
          <input
            type="password"
            required
            minLength={6}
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
          {submitting ? "Creating account…" : "Create account"}
        </button>
      </form>

      <p className="text-sm text-gray-600 mt-6">
        Already have an account?{" "}
        <Link to="/login" className="text-forest-500 font-medium">
          Log in
        </Link>
      </p>
    </div>
  );
};

export default Register;
