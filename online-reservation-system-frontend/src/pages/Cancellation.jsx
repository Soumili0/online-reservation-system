import CancelReservation from "./CancelReservation";

function Cancellation() {
  return (
    <div className="cancellation-page">
      <h2>Cancellation</h2>
      <p>If you need to cancel, enter your PNR below.</p>
      <CancelReservation />
    </div>
  );
}

export default Cancellation;
