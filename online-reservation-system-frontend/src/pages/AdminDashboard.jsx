import { useEffect, useState } from "react";
import { getAdminUsers, getAdminReservations, getAdminTrains } from "../services/adminService";
import { Link } from "react-router-dom";

function AdminDashboard() {
  const [counts, setCounts] = useState({ users: 0, reservations: 0, trains: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getAdminUsers(), getAdminReservations(), getAdminTrains()])
      .then(([usersRes, reservationsRes, trainsRes]) => {
        setCounts({
          users: usersRes.data.length,
          reservations: reservationsRes.data.length,
          trains: trainsRes.data.length,
        });
      })
      .catch(() => {
        setCounts({ users: 0, reservations: 0, trains: 0 });
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="admin-dashboard-page">
      <div className="admin-hero">
        <div>
          <p className="hero-label">Admin Console</p>
          <h1>Manage users, trains, and reservations</h1>
          <p className="hero-subtitle">
            Use the admin dashboard to review system activity, manage inventory, and support customers.
          </p>
        </div>
      </div>

      <div className="admin-stats-grid">
        <article className="stat-card card-primary">
          <p className="stat-label">Total Users</p>
          <h2>{loading ? "..." : counts.users}</h2>
        </article>
        <article className="stat-card card-success">
          <p className="stat-label">Total Reservations</p>
          <h2>{loading ? "..." : counts.reservations}</h2>
        </article>
        <article className="stat-card card-info">
          <p className="stat-label">Available Trains</p>
          <h2>{loading ? "..." : counts.trains}</h2>
        </article>
      </div>

      <div className="admin-actions-grid">
        <Link to="/admin/users" className="action-card action-list">
          <h3>Manage Users</h3>
          <p>View all registered users and active roles.</p>
        </Link>
        <Link to="/admin/reservations" className="action-card action-bookings">
          <h3>All Reservations</h3>
          <p>Review bookings and track reservation activity.</p>
        </Link>
        <Link to="/admin/trains" className="action-card action-create">
          <h3>Manage Trains</h3>
          <p>Add or review train schedules and service routes.</p>
        </Link>
        <Link to="/admin/cancellations" className="action-card action-danger">
          <h3>View Cancellations</h3>
          <p>Monitor canceled requests and customer recovery details.</p>
        </Link>
        <Link to="/admin/reports" className="action-card action-info">
          <h3>Daily Reports</h3>
          <p>View daily booking and cancellation statistics.</p>
        </Link>
        <Link to="/admin/train-reports" className="action-card action-success">
          <h3>Train Statistics</h3>
          <p>Analyze train performance and booking trends.</p>
        </Link>
      </div>
    </div>
  );
}

export default AdminDashboard;
