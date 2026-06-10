import { useEffect, useState } from "react";
import { getAdminReservations, updateReservationStatus } from "../services/adminService";
import "../styles/AdminManagement.css";

function AdminReservationManagement() {
  const [reservations, setReservations] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadReservations();
  }, []);

  const loadReservations = async () => {
    try {
      const res = await getAdminReservations();
      setReservations(res.data);
    } catch (err) {
      setError("Unable to load reservations.");
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (pnrNumber, newStatus) => {
    try {
      await updateReservationStatus({ pnrNumber, status: newStatus });
      setReservations((prev) =>
        prev.map((r) =>
          r.pnrNumber === pnrNumber ? { ...r, status: newStatus } : r
        )
      );
      alert("Reservation status updated.");
    } catch (err) {
      alert("Unable to update status.");
    }
  };

  const filteredReservations = reservations.filter((reservation) => {
    const lowerSearch = searchTerm.toLowerCase();
    return (
      reservation.pnrNumber?.toLowerCase().includes(lowerSearch) ||
      reservation.fullName?.toLowerCase().includes(lowerSearch) ||
      reservation.source?.toLowerCase().includes(lowerSearch) ||
      reservation.destination?.toLowerCase().includes(lowerSearch) ||
      reservation.userEmail?.toLowerCase().includes(lowerSearch)
    );
  });

  return (
    <div className="admin-page">
      <h2>Reservation Management</h2>
      <div className="admin-search-bar">
        <input
          type="text"
          placeholder="Search reservations by PNR, user, or route"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
      {loading && <p>Loading reservations...</p>}
      {error && <p>{error}</p>}
      {!loading && !error && (
        <div className="reservation-grid">
          {filteredReservations.map((reservation) => (
            <div key={reservation.pnrNumber} className="reservation-card admin-card">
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
                <strong>User:</strong> {reservation.userEmail || "Guest"}
              </p>
              <div className="status-update">
                <div className="reservation-actions">
                  {reservation.status !== "BOOKED" && (
                    <button
                      type="button"
                      onClick={() => handleStatusUpdate(reservation.pnrNumber, "BOOKED")}
                      className="action-btn action-approve"
                    >
                      Approve
                    </button>
                  )}
                  {reservation.status !== "CANCELLED" && (
                    <button
                      type="button"
                      onClick={() => handleStatusUpdate(reservation.pnrNumber, "CANCELLED")}
                      className="action-btn action-reject"
                    >
                      Reject / Cancel
                    </button>
                  )}
                  {reservation.status !== "PENDING" && (
                    <button
                      type="button"
                      onClick={() => handleStatusUpdate(reservation.pnrNumber, "PENDING")}
                      className="action-btn action-pending"
                    >
                      Mark Pending
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
          {filteredReservations.length === 0 && (
            <div className="admin-empty-state">
              No reservations found for this search.
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default AdminReservationManagement;
