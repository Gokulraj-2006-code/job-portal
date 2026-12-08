import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./pages/Home";
import JobSearch from "./pages/JobSearch";
import JobDetails from "./pages/JobDetails";
import Login from "./pages/Auth/Login";
import Register from "./pages/Auth/Register";

import SeekerDashboard from "./pages/JobSeeker/Dashboard";
import SeekerProfile from "./pages/JobSeeker/Profile";
import AppliedJobs from "./pages/JobSeeker/AppliedJobs";

import RecruiterDashboard from "./pages/Recruiter/Dashboard";
import CompanyProfile from "./pages/Recruiter/CompanyProfile";
import PostJob from "./pages/Recruiter/PostJob";
import EditJob from "./pages/Recruiter/EditJob";
import ManageJobs from "./pages/Recruiter/ManageJobs";
import Applicants from "./pages/Recruiter/Applicants";

import AdminDashboard from "./pages/Admin/Dashboard";
import AdminManageUsers from "./pages/Admin/ManageUsers";
import AdminManageJobs from "./pages/Admin/ManageJobs";

function App() {
  return (
    <div className="min-h-screen bg-paper text-ink font-body">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/jobs" element={<JobSearch />} />
        <Route path="/jobs/:id" element={<JobDetails />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Job seeker */}
        <Route
          path="/seeker/dashboard"
          element={
            <ProtectedRoute roles={["jobseeker"]}>
              <SeekerDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/seeker/profile"
          element={
            <ProtectedRoute roles={["jobseeker"]}>
              <SeekerProfile />
            </ProtectedRoute>
          }
        />
        <Route
          path="/seeker/applications"
          element={
            <ProtectedRoute roles={["jobseeker"]}>
              <AppliedJobs />
            </ProtectedRoute>
          }
        />

        {/* Recruiter */}
        <Route
          path="/recruiter/dashboard"
          element={
            <ProtectedRoute roles={["recruiter"]}>
              <RecruiterDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/recruiter/profile"
          element={
            <ProtectedRoute roles={["recruiter"]}>
              <CompanyProfile />
            </ProtectedRoute>
          }
        />
        <Route
          path="/recruiter/jobs"
          element={
            <ProtectedRoute roles={["recruiter"]}>
              <ManageJobs />
            </ProtectedRoute>
          }
        />
        <Route
          path="/recruiter/jobs/new"
          element={
            <ProtectedRoute roles={["recruiter"]}>
              <PostJob />
            </ProtectedRoute>
          }
        />
        <Route
          path="/recruiter/jobs/:id/edit"
          element={
            <ProtectedRoute roles={["recruiter"]}>
              <EditJob />
            </ProtectedRoute>
          }
        />
        <Route
          path="/recruiter/jobs/:jobId/applicants"
          element={
            <ProtectedRoute roles={["recruiter"]}>
              <Applicants />
            </ProtectedRoute>
          }
        />

        {/* Admin */}
        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute roles={["admin"]}>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/users"
          element={
            <ProtectedRoute roles={["admin"]}>
              <AdminManageUsers />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/jobs"
          element={
            <ProtectedRoute roles={["admin"]}>
              <AdminManageJobs />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<Home />} />
      </Routes>
    </div>
  );
}

export default App;
