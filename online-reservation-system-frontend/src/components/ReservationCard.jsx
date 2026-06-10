function ReservationCard({ reservation }) {
  return (
    <div className="reservation-card">
      <h4>PNR: {reservation.pnrNumber}</h4>
      <p>
        {reservation.fullName} | {reservation.source} → {reservation.destination}
      </p>
      <p>Date: {reservation.journeyDate}</p>
      <p>Class: {reservation.classType}</p>
      <p>Status: {reservation.status}</p>
    </div>
  );
}

export default ReservationCard;
