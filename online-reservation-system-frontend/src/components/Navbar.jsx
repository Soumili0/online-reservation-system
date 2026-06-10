import { useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

function Navbar() {
  const { isAuthenticated, logout, user } = useContext(AuthContext);

  return (
    <header className="navbar">
      <div className="navbar-brand">
        <Link to="/home">Online Reservation</Link>
      </div>
      <nav className="navbar-links">
        {isAuthenticated ? (
          <>
            {user?.role === "ADMIN" ? (
              <>
                <Link to="/admin/dashboard">Admin Dashboard</Link>
                <Link to="/admin/users">Users</Link>
                <Link to="/admin/trains">Trains</Link>
                <Link to="/admin/reservations">Reservations</Link>
                <Link to="/admin/reports">Daily Reports</Link>
                <Link to="/admin/train-reports">Train Stats</Link>
              </>
            ) : (
              <>
                <Link to="/dashboard">Dashboard</Link>
                <Link to="/train-search">Search Trains</Link>
                <Link to="/my-reservations">My Reservations</Link>
                <Link to="/my-bookings">My Bookings</Link>
                <Link to="/cancel-reservation">Cancel</Link>
              </>
            )}
            <Link to="/profile">Profile</Link>
            <button type="button" onClick={logout} className="logout-button">
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </nav>
      {isAuthenticated && <div className="navbar-user">Hello, {user?.email || "Guest"}</div>}
    </header>
  );
}

export default Navbar;
