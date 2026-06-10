import { useEffect, useState } from "react";
import { getAdminReservations } from "../services/adminService";

function AdminReservations() {
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getAdminReservations()
      .then((res) => setReservations(res.data))
      .catch(() => setError("Unable to load reservations."))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="admin-page">
      <h2>All Reservations</h2>
      {loading && <p>Loading reservations...</p>}
      {error && <p>{error}</p>}
      {!loading && !error && (
        <div className="reservation-grid">
          {reservations.length === 0 ? (
            <p>No reservations found.</p>
          ) : (
            reservations.map((reservation) => (
              <div key={reservation.pnrNumber || reservation.id} className="reservation-card admin-card">
                <p>
                  <strong>PNR:</strong> {reservation.pnrNumber}
                </p>
                <p>
                  <strong>Passenger:</strong> {reservation.fullName}
                </p>
                <p>
                  <strong>Route:</strong> {reservation.source} → {reservation.destination}
                </p>
                <p>
                  <strong>Date:</strong> {reservation.journeyDate}
                </p>
                <p>
                  <strong>Status:</strong> {reservation.status}
                </p>
                <p>
                  <strong>User:</strong> {reservation.userEmail || "Guest"}
                </p>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}

export default AdminReservations;
