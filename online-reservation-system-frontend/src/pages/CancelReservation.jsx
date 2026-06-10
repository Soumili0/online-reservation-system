import { useState } from "react";
import { cancelReservation } from "../services/reservationService";

function CancelReservation() {
  const [pnr, setPnr] = useState("");

  const handleCancel = async () => {
    if (!pnr.trim()) {
      alert("Please enter a PNR number.");
      return;
    }

    try {
      const res = await cancelReservation(pnr);
      alert("Reservation Cancelled\nPNR: " + res.data.pnrNumber);
      setPnr("");
    } catch (error) {
      alert("Reservation Not Found");
    }
  };

  return (
    <div className="cancel-page">
      <h2>Cancel Reservation</h2>
      <input
        placeholder="Enter PNR"
        value={pnr}
        onChange={(e) => setPnr(e.target.value)}
      />
      <button type="button" onClick={handleCancel}>
        Cancel Reservation
      </button>
    </div>
  );
}

export default CancelReservation;
