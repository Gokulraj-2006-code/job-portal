import { useEffect, useState } from "react";
import api from "../../api/axios";

const CompanyProfile = () => {
  const [profile, setProfile] = useState(null);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    api.get("/recruiter/profile").then(({ data }) => setProfile(data));
  }, []);

  if (!profile) return <p className="max-w-2xl mx-auto px-6 py-10 text-gray-500">Loading…</p>;

  const update = (field, value) => setProfile({ ...profile, [field]: value });

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage("");
    try {
      const { data } = await api.put("/recruiter/profile", profile);
      setProfile(data);
      setMessage("Company profile saved.");
    } catch (err) {
      setMessage(err.response?.data?.message || "Could not save profile.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-6 py-10">
      <p className="eyebrow mb-1">Recruiter</p>
      <h1 className="font-display text-3xl mb-8">Company profile</h1>

      <form onSubmit={handleSave} className="card p-6 space-y-4">
        <div>
          <label className="text-sm font-medium block mb-1">Company name</label>
          <input
            required
            className="w-full border border-border rounded-md px-3 py-2"
            value={profile.companyName}
            onChange={(e) => update("companyName", e.target.value)}
          />
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium block mb-1">Industry</label>
            <input
              className="w-full border border-border rounded-md px-3 py-2"
              value={profile.industry}
              onChange={(e) => update("industry", e.target.value)}
            />
          </div>
          <div>
            <label className="text-sm font-medium block mb-1">Location</label>
            <input
              className="w-full border border-border rounded-md px-3 py-2"
              value={profile.location}
              onChange={(e) => update("location", e.target.value)}
            />
          </div>
          <div>
            <label className="text-sm font-medium block mb-1">Website</label>
            <input
              className="w-full border border-border rounded-md px-3 py-2"
              value={profile.companyWebsite}
              onChange={(e) => update("companyWebsite", e.target.value)}
            />
          </div>
          <div>
            <label className="text-sm font-medium block mb-1">Your designation</label>
            <input
              className="w-full border border-border rounded-md px-3 py-2"
              value={profile.designation}
              onChange={(e) => update("designation", e.target.value)}
            />
          </div>
          <div>
            <label className="text-sm font-medium block mb-1">Phone</label>
            <input
              className="w-full border border-border rounded-md px-3 py-2"
              value={profile.phone}
              onChange={(e) => update("phone", e.target.value)}
            />
          </div>
        </div>
        <div>
          <label className="text-sm font-medium block mb-1">Company description</label>
          <textarea
            className="w-full border border-border rounded-md px-3 py-2 h-28"
            value={profile.companyDescription}
            onChange={(e) => update("companyDescription", e.target.value)}
          />
        </div>

        {message && <p className="text-sm text-forest-500">{message}</p>}

        <button
          type="submit"
          disabled={saving}
          className="bg-forest-500 text-white px-6 py-2.5 rounded-md hover:bg-forest-600 disabled:opacity-60"
        >
          {saving ? "Saving…" : "Save profile"}
        </button>
      </form>
    </div>
  );
};

export default CompanyProfile;
