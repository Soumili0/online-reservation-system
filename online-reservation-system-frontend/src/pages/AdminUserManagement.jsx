import { useEffect, useState } from "react";
import { getAdminUsers, deleteAdminUser } from "../services/adminService";
import "../styles/AdminManagement.css";

function AdminUserManagement() {
  const [users, setUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      const res = await getAdminUsers();
      setUsers(res.data);
    } catch (err) {
      setError("Unable to load users.");
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteUser = async (userId) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      try {
        await deleteAdminUser(userId);
        setUsers((prev) => prev.filter((u) => u.id !== userId));
        alert("User deleted successfully.");
      } catch (err) {
        alert("Unable to delete user.");
      }
    }
  };

  const filteredUsers = users.filter((user) => {
    const lowerSearch = searchTerm.toLowerCase();
    return (
      user.email.toLowerCase().includes(lowerSearch) ||
      user.name.toLowerCase().includes(lowerSearch) ||
      (user.city || "").toLowerCase().includes(lowerSearch) ||
      user.role.toLowerCase().includes(lowerSearch)
    );
  });

  return (
    <div className="admin-page">
      <h2>User Management</h2>
      <div className="admin-search-bar">
        <input
          type="text"
          placeholder="Search users by email, name, city, or role"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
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
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
            {filteredUsers.length > 0 ? (
              filteredUsers.map((user) => (
                <tr key={user.id}>
                  <td>{user.email}</td>
                  <td>{user.name}</td>
                  <td>{user.phoneNumber || "-"}</td>
                  <td>{user.city || "-"}</td>
                  <td>
                    <span className={`role-badge ${user.role.toLowerCase()}`}>
                      {user.role}
                    </span>
                  </td>
                  <td>
                    {user.role !== "ADMIN" && (
                      <button
                        onClick={() => handleDeleteUser(user.id)}
                        className="delete-btn"
                      >
                        Delete
                      </button>
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6">No users found for this search.</td>
              </tr>
            )}
          </tbody>
          </table>
        </section>
      )}
    </div>
  );
}

export default AdminUserManagement;
