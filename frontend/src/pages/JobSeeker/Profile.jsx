import { useEffect, useState } from "react";
import api from "../../api/axios";

const emptyEducation = { degree: "", institution: "", yearOfCompletion: "" };
const emptyExperience = { title: "", company: "", durationMonths: "", description: "" };

const Profile = () => {
  const [profile, setProfile] = useState(null);
  const [skillInput, setSkillInput] = useState("");
  const [resumeFile, setResumeFile] = useState(null);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    api.get("/jobseeker/profile").then(({ data }) => setProfile(data));
  }, []);

  if (!profile) return <p className="max-w-3xl mx-auto px-6 py-10 text-gray-500">Loading…</p>;

  const update = (field, value) => setProfile({ ...profile, [field]: value });

  const addSkill = () => {
    if (skillInput.trim() && !profile.skills.includes(skillInput.trim())) {
      update("skills", [...profile.skills, skillInput.trim()]);
    }
    setSkillInput("");
  };

  const removeSkill = (skill) => update("skills", profile.skills.filter((s) => s !== skill));

  const addEducation = () => update("education", [...profile.education, { ...emptyEducation }]);
  const updateEducation = (i, field, value) => {
    const next = [...profile.education];
    next[i] = { ...next[i], [field]: value };
    update("education", next);
  };
  const removeEducation = (i) => update("education", profile.education.filter((_, idx) => idx !== i));

  const addExperience = () => update("experience", [...profile.experience, { ...emptyExperience }]);
  const updateExperience = (i, field, value) => {
    const next = [...profile.experience];
    next[i] = { ...next[i], [field]: value };
    update("experience", next);
  };
  const removeExperience = (i) => update("experience", profile.experience.filter((_, idx) => idx !== i));

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage("");
    try {
      const { data } = await api.put("/jobseeker/profile", profile);
      setProfile(data);
      setMessage("Profile saved.");
    } catch (err) {
      setMessage(err.response?.data?.message || "Could not save profile.");
    } finally {
      setSaving(false);
    }
  };

  const handleResumeUpload = async () => {
    if (!resumeFile) return;
    const formData = new FormData();
    formData.append("resume", resumeFile);
    setMessage("");
    try {
      const { data } = await api.post("/jobseeker/resume", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setProfile({ ...profile, resume: data.resume });
      setMessage("Resume uploaded.");
      setResumeFile(null);
    } catch (err) {
      setMessage(err.response?.data?.message || "Resume upload failed.");
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-6 py-10">
      <p className="eyebrow mb-1">Your profile</p>
      <h1 className="font-display text-3xl mb-8">Job seeker profile</h1>

      {/* Resume */}
      <section className="card p-6 mb-6">
        <h2 className="font-display text-lg mb-3">Resume</h2>
        {profile.resume?.fileName ? (
          <p className="text-sm text-gray-600 mb-3">
            Current file: <span className="font-medium">{profile.resume.fileName}</span>
          </p>
        ) : (
          <p className="text-sm text-gray-500 mb-3">No resume uploaded yet — required before applying.</p>
        )}
        <div className="flex gap-3">
          <input
            type="file"
            accept=".pdf,.doc,.docx"
            onChange={(e) => setResumeFile(e.target.files[0])}
            className="text-sm"
          />
          <button
            type="button"
            onClick={handleResumeUpload}
            disabled={!resumeFile}
            className="bg-forest-500 text-white px-4 py-2 rounded-md text-sm hover:bg-forest-600 disabled:opacity-50"
          >
            Upload
          </button>
        </div>
      </section>

      <form onSubmit={handleSave} className="space-y-6">
        {/* Personal details */}
        <section className="card p-6">
          <h2 className="font-display text-lg mb-3">Personal details</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium block mb-1">Headline</label>
              <input
                className="w-full border border-border rounded-md px-3 py-2"
                value={profile.headline}
                onChange={(e) => update("headline", e.target.value)}
                placeholder="e.g. Frontend Developer"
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
            <div>
              <label className="text-sm font-medium block mb-1">Location</label>
              <input
                className="w-full border border-border rounded-md px-3 py-2"
                value={profile.location}
                onChange={(e) => update("location", e.target.value)}
              />
            </div>
            <div>
              <label className="text-sm font-medium block mb-1">Total experience (years)</label>
              <input
                type="number"
                min="0"
                className="w-full border border-border rounded-md px-3 py-2"
                value={profile.totalExperienceYears}
                onChange={(e) => update("totalExperienceYears", Number(e.target.value))}
              />
            </div>
          </div>
        </section>

        {/* Skills */}
        <section className="card p-6">
          <h2 className="font-display text-lg mb-3">Skills</h2>
          <div className="flex gap-2 mb-3">
            <input
              className="flex-1 border border-border rounded-md px-3 py-2"
              value={skillInput}
              placeholder="Add a skill and press Enter"
              onChange={(e) => setSkillInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addSkill())}
            />
            <button
              type="button"
              onClick={addSkill}
              className="border border-border px-4 rounded-md text-sm hover:border-forest-400"
            >
              Add
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {profile.skills.map((skill) => (
              <span
                key={skill}
                className="text-xs bg-amber-50 text-amber-600 px-2.5 py-1 rounded-full flex items-center gap-1.5"
              >
                {skill}
                <button type="button" onClick={() => removeSkill(skill)} className="hover:text-status-rejected">
                  ×
                </button>
              </span>
            ))}
          </div>
        </section>

        {/* Education */}
        <section className="card p-6">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-display text-lg">Education</h2>
            <button type="button" onClick={addEducation} className="text-sm text-forest-500 font-medium">
              + Add
            </button>
          </div>
          {profile.education.map((edu, i) => (
            <div key={i} className="grid md:grid-cols-4 gap-2 mb-3 items-start">
              <input
                placeholder="Degree"
                className="border border-border rounded-md px-3 py-2"
                value={edu.degree}
                onChange={(e) => updateEducation(i, "degree", e.target.value)}
              />
              <input
                placeholder="Institution"
                className="border border-border rounded-md px-3 py-2"
                value={edu.institution}
                onChange={(e) => updateEducation(i, "institution", e.target.value)}
              />
              <input
                type="number"
                placeholder="Year"
                className="border border-border rounded-md px-3 py-2"
                value={edu.yearOfCompletion}
                onChange={(e) => updateEducation(i, "yearOfCompletion", Number(e.target.value))}
              />
              <button type="button" onClick={() => removeEducation(i)} className="text-status-rejected text-sm">
                Remove
              </button>
            </div>
          ))}
        </section>

        {/* Experience */}
        <section className="card p-6">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-display text-lg">Experience</h2>
            <button type="button" onClick={addExperience} className="text-sm text-forest-500 font-medium">
              + Add
            </button>
          </div>
          {profile.experience.map((exp, i) => (
            <div key={i} className="grid md:grid-cols-2 gap-2 mb-3">
              <input
                placeholder="Title"
                className="border border-border rounded-md px-3 py-2"
                value={exp.title}
                onChange={(e) => updateExperience(i, "title", e.target.value)}
              />
              <input
                placeholder="Company"
                className="border border-border rounded-md px-3 py-2"
                value={exp.company}
                onChange={(e) => updateExperience(i, "company", e.target.value)}
              />
              <input
                type="number"
                placeholder="Duration (months)"
                className="border border-border rounded-md px-3 py-2"
                value={exp.durationMonths}
                onChange={(e) => updateExperience(i, "durationMonths", Number(e.target.value))}
              />
              <input
                placeholder="Description"
                className="border border-border rounded-md px-3 py-2"
                value={exp.description}
                onChange={(e) => updateExperience(i, "description", e.target.value)}
              />
              <button type="button" onClick={() => removeExperience(i)} className="text-status-rejected text-sm">
                Remove
              </button>
            </div>
          ))}
        </section>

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

export default Profile;
