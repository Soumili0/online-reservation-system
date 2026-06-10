import { Link } from "react-router-dom";

function AdminHome() {
  return (
    <div className="home-page">
      <h2>Admin Home</h2>
      <p>Choose an admin function from the dashboard.</p>
      <Link to="/admin/dashboard">Go to Admin Dashboard</Link>
    </div>
  );
}

export default AdminHome;
