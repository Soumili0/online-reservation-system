import { useEffect, useState } from "react";
import { getReservations } from "../services/reservationService";
import ReservationCard from "../components/ReservationCard";

function MyReservations() {
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getReservations()
      .then((res) => {
        setReservations(res.data);
      })
      .catch(() => {
        setError("Unable to load reservations.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <div className="reservations-page">
      <h2>My Reservations</h2>
      {loading && <p>Loading reservations...</p>}
      {error && <p>{error}</p>}

      {!loading && !error && (
        <div className="reservation-list">
          {reservations.length === 0 ? (
            <p>No reservations found.</p>
          ) : (
            reservations.map((reservation) => (
              <ReservationCard
                key={reservation.pnrNumber || reservation.id}
                reservation={reservation}
              />
            ))
          )}
        </div>
      )}
    </div>
  );
}

export default MyReservations;
