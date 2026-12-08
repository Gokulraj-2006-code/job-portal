import { useEffect, useState } from "react";
import api from "../../api/axios";

const ManageUsers = () => {
  const [users, setUsers] = useState([]);
  const [roleFilter, setRoleFilter] = useState("");
  const [loading, setLoading] = useState(true);

  const load = () => {
    setLoading(true);
    api
      .get("/admin/users", { params: roleFilter ? { role: roleFilter } : {} })
      .then(({ data }) => setUsers(data))
      .finally(() => setLoading(false));
  };

  useEffect(load, [roleFilter]);

  const toggleActive = async (id) => {
    const { data } = await api.put(`/admin/users/${id}/toggle-active`);
    setUsers(users.map((u) => (u._id === id ? data.user : u)));
  };

  const remove = async (id) => {
    if (!window.confirm("Delete this user account? This cannot be undone.")) return;
    await api.delete(`/admin/users/${id}`);
    setUsers(users.filter((u) => u._id !== id));
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-10">
      <p className="eyebrow mb-1">Admin</p>
      <h1 className="font-display text-3xl mb-6">Manage users</h1>

      <div className="flex gap-2 mb-6">
        {["", "jobseeker", "recruiter"].map((r) => (
          <button
            key={r || "all"}
            onClick={() => setRoleFilter(r)}
            className={`px-4 py-1.5 rounded-md text-sm capitalize ${
              roleFilter === r ? "bg-forest-500 text-white" : "border border-border"
            }`}
          >
            {r || "All"}
          </button>
        ))}
      </div>

      {loading ? (
        <p className="text-gray-500">Loading…</p>
      ) : (
        <div className="space-y-3">
          {users.map((u) => (
            <div key={u._id} className="card p-4 flex items-center justify-between">
              <div>
                <p className="font-medium">
                  {u.name} <span className="eyebrow ml-2">{u.role}</span>
                </p>
                <p className="text-sm text-gray-500">{u.email}</p>
              </div>
              <div className="flex gap-3 text-sm items-center">
                <span className={u.isActive ? "text-forest-500" : "text-status-rejected"}>
                  {u.isActive ? "Active" : "Deactivated"}
                </span>
                <button onClick={() => toggleActive(u._id)} className="text-forest-500 font-medium">
                  {u.isActive ? "Deactivate" : "Activate"}
                </button>
                <button onClick={() => remove(u._id)} className="text-status-rejected font-medium">
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ManageUsers;
