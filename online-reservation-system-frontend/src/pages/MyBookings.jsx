import { useEffect, useState } from "react";
import { getReservations } from "../services/reservationService";
import ReservationCard from "../components/ReservationCard";

function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getReservations()
      .then((res) => setBookings(res.data))
      .catch(() => setError("Unable to load bookings."))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="bookings-page">
      <h2>My Bookings</h2>
      {loading && <p>Loading bookings...</p>}
      {error && <p>{error}</p>}
      {!loading && !error && (
        <div className="booking-list">
          {bookings.length === 0 ? (
            <p>No bookings found.</p>
          ) : (
            bookings.map((booking) => (
              <ReservationCard
                key={booking.pnrNumber || booking.id}
                reservation={booking}
              />
            ))
          )}
        </div>
      )}
    </div>
  );
}

export default MyBookings;
