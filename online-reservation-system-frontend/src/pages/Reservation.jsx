import { useContext, useState } from "react";
import { createReservation } from "../services/reservationService";
import { AuthContext } from "../context/AuthContext";

function Reservation() {
  const { user } = useContext(AuthContext);
  const [form, setForm] = useState({
    fullName: "",
    age: "",
    gender: "",
    source: "",
    destination: "",
    journeyDate: "",
    classType: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      ...form,
      fullName: form.fullName || user?.email || "Anonymous",
    };

    const res = await createReservation(payload);

    alert("Reservation Successful\nPNR : " + res.data.pnrNumber);
    setForm({
      fullName: "",
      age: "",
      gender: "",
      source: "",
      destination: "",
      journeyDate: "",
      classType: "",
    });
  };

  return (
    <div className="reservation-page">
      <h2>Reservation Form</h2>
      <form onSubmit={handleSubmit} className="reservation-form">
        <input
          placeholder="Full Name"
          value={form.fullName}
          onChange={(e) => setForm({ ...form, fullName: e.target.value })}
          required
        />

        <input
          placeholder="Age"
          type="number"
          value={form.age}
          onChange={(e) => setForm({ ...form, age: e.target.value })}
          required
        />

        <input
          placeholder="Gender"
          value={form.gender}
          onChange={(e) => setForm({ ...form, gender: e.target.value })}
          required
        />

        <input
          placeholder="Source"
          value={form.source}
          onChange={(e) => setForm({ ...form, source: e.target.value })}
          required
        />

        <input
          placeholder="Destination"
          value={form.destination}
          onChange={(e) => setForm({ ...form, destination: e.target.value })}
          required
        />

        <input
          type="date"
          value={form.journeyDate}
          onChange={(e) => setForm({ ...form, journeyDate: e.target.value })}
          required
        />

        <input
          placeholder="Class Type"
          value={form.classType}
          onChange={(e) => setForm({ ...form, classType: e.target.value })}
          required
        />

        <button type="submit">Book Ticket</button>
      </form>
    </div>
  );
}

export default Reservation;
