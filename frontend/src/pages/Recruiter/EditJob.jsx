import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../api/axios";
import JobForm from "../../components/JobForm";

const EditJob = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);

  useEffect(() => {
    api.get(`/jobs/${id}`).then(({ data }) => setJob(data));
  }, [id]);

  const handleSubmit = async (updated) => {
    await api.put(`/jobs/${id}`, updated);
    navigate("/recruiter/jobs");
  };

  if (!job) return <p className="max-w-3xl mx-auto px-6 py-10 text-gray-500">Loading…</p>;

  return (
    <div className="max-w-3xl mx-auto px-6 py-10">
      <p className="eyebrow mb-1">Recruiter</p>
      <h1 className="font-display text-3xl mb-8">Edit job posting</h1>
      <JobForm initialValue={job} onSubmit={handleSubmit} submitLabel="Save changes" />
    </div>
  );
};

export default EditJob;
