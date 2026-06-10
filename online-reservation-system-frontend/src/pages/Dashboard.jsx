import { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { getReservations } from "../services/reservationService";
import "../styles/Dashboard.css";

function Dashboard() {
  const { user } = useContext(AuthContext);
  const [stats, setStats] = useState({
    total: 0,
    upcoming: 0,
    bookings: 0,
    cancelled: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getReservations()
      .then((res) => {
        const reservations = res.data || [];
        const total = reservations.length;
        const cancelled = reservations.filter(
          (reservation) =>
            reservation.status &&
            reservation.status.toString().toLowerCase() === "cancelled"
        ).length;
        const upcoming = reservations.filter((reservation) => {
          if (!reservation.journeyDate) return false;
          const journeyDate = new Date(reservation.journeyDate);
          const today = new Date();
          today.setHours(0, 0, 0, 0);
          return (
            journeyDate >= today &&
            reservation.status?.toString().toLowerCase() !== "cancelled"
          );
        }).length;
        const bookings = reservations.filter(
          (reservation) =>
            reservation.status?.toString().toLowerCase() !== "cancelled"
        ).length;

        setStats({ total, upcoming, bookings, cancelled });
      })
      .catch(() => {
        setError("Unable to load dashboard data.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <div className="dashboard-page">
      <aside className="dashboard-sidebar">
        <div className="sidebar-brand">
          <div className="brand-icon">🚆</div>
          <div>
            <h2>Online Reservation</h2>
            <p>Reservation System</p>
          </div>
        </div>

        <div className="sidebar-description">
          Manage reservations, bookings, and cancellations from one place.
        </div>

        <ul className="sidebar-nav">
          <li>
            <Link to="/dashboard" className="active">
              Dashboard
            </Link>
          </li>
          <li>
            <Link to="/reservation">Make Reservation</Link>
          </li>
          <li>
            <Link to="/my-reservations">My Reservations</Link>
          </li>
          <li>
            <Link to="/my-bookings">My Bookings</Link>
          </li>
          <li>
            <Link to="/cancel-reservation">Cancel Reservation</Link>
          </li>
          <li>
            <Link to="/profile">Profile</Link>
          </li>
        </ul>

        <div className="sidebar-footer">
          <span>Quick actions always available.</span>
        </div>
      </aside>

      <main className="dashboard-content">
        <section className="dashboard-hero">
          <div className="hero-copy">
            <p className="hero-label">Welcome back,</p>
            <h1>
              {user?.email || "Guest"}, manage your train reservations easily
            </h1>
            <p className="hero-subtitle">
              Track upcoming trips, bookings, cancellations, and manage your
              profile from one dashboard.
            </p>
          </div>
          <div className="hero-meta">
            <div className="hero-metric">
              <span>Active user</span>
              <strong>{user?.email || "Guest"}</strong>
            </div>
          </div>
        </section>

        <section className="dashboard-stats">
          {loading ? (
            <div className="stats-loading">Loading dashboard...</div>
          ) : error ? (
            <div className="stats-error">{error}</div>
          ) : (
            <div className="stats-grid">
              <article className="stat-card card-primary">
                <div className="stat-icon">🎫</div>
                <div>
                  <p className="stat-label">Total Reservations</p>
                  <h2>{stats.total}</h2>
                  <p className="stat-subtitle">All time</p>
                </div>
              </article>

              <article className="stat-card card-success">
                <div className="stat-icon">📅</div>
                <div>
                  <p className="stat-label">Upcoming Trips</p>
                  <h2>{stats.upcoming}</h2>
                  <p className="stat-subtitle">Next 30 days</p>
                </div>
              </article>

              <article className="stat-card card-info">
                <div className="stat-icon">🧳</div>
                <div>
                  <p className="stat-label">Total Bookings</p>
                  <h2>{stats.bookings}</h2>
                  <p className="stat-subtitle">All time</p>
                </div>
              </article>

              <article className="stat-card card-danger">
                <div className="stat-icon">❌</div>
                <div>
                  <p className="stat-label">Cancelled</p>
                  <h2>{stats.cancelled}</h2>
                  <p className="stat-subtitle">All time</p>
                </div>
              </article>
            </div>
          )}
        </section>

        <section className="quick-actions">
          <div className="quick-title">
            <h2>Quick Actions</h2>
            <p>Jump to the most common reservation tasks.</p>
          </div>

          <div className="quick-grid">
            <Link to="/reservation" className="action-card action-book">
              <div className="action-icon">🔍</div>
              <h3>Search Train</h3>
              <p>Search trains between stations.</p>
              <span className="action-button">Search Now</span>
            </Link>

            <Link to="/reservation" className="action-card action-create">
              <div className="action-icon">💚</div>
              <h3>Make Reservation</h3>
              <p>Book your ticket easily.</p>
              <span className="action-button">Book Now</span>
            </Link>

            <Link to="/my-reservations" className="action-card action-list">
              <div className="action-icon">📋</div>
              <h3>My Reservations</h3>
              <p>View and manage your reservations.</p>
              <span className="action-button">View All</span>
            </Link>

            <Link to="/my-bookings" className="action-card action-bookings">
              <div className="action-icon">📆</div>
              <h3>My Bookings</h3>
              <p>Check your booking details.</p>
              <span className="action-button">View Bookings</span>
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Dashboard;
