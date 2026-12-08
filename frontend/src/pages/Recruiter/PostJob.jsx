import { useNavigate } from "react-router-dom";
import api from "../../api/axios";
import JobForm from "../../components/JobForm";

const PostJob = () => {
  const navigate = useNavigate();

  const handleSubmit = async (job) => {
    await api.post("/jobs", job);
    navigate("/recruiter/jobs");
  };

  return (
    <div className="max-w-3xl mx-auto px-6 py-10">
      <p className="eyebrow mb-1">Recruiter</p>
      <h1 className="font-display text-3xl mb-8">Post a new job</h1>
      <JobForm onSubmit={handleSubmit} submitLabel="Publish job" />
    </div>
  );
};

export default PostJob;
