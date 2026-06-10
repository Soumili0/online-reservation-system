import { useEffect, useState } from "react";
import { getAdminUsers } from "../services/adminService";

function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getAdminUsers()
      .then((res) => setUsers(res.data))
      .catch(() => setError("Unable to load users."))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="admin-page">
      <h2>User Management</h2>
      {loading && <p>Loading users...</p>}
      {error && <p>{error}</p>}
      {!loading && !error && (
        <section className="admin-table">
          <table>
            <thead>
              <tr>
                <th>Email</th>
                <th>Name</th>
                <th>Phone</th>
                <th>City</th>
                <th>Role</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id}>
                  <td>{user.email}</td>
                  <td>{user.name}</td>
                  <td>{user.phoneNumber || "-"}</td>
                  <td>{user.city || "-"}</td>
                  <td>{user.role}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}
    </div>
  );
}

export default AdminUsers;
