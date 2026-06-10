import { useEffect, useState } from "react";
import { addTrain, getTrains } from "../services/trainService";

function AdminTrains() {
  const [trains, setTrains] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ trainNumber: "", trainName: "", source: "", destination: "", classType: "" });
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  useEffect(() => {
    getTrains()
      .then((res) => setTrains(res.data))
      .catch(() => setError("Unable to load train list."))
      .finally(() => setLoading(false));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccess(null);
    setError(null);

    try {
      const res = await addTrain(form);
      setTrains((prev) => [...prev, res.data]);
      setSuccess("Train added successfully.");
      setForm({ trainNumber: "", trainName: "", source: "", destination: "", classType: "" });
    } catch (err) {
      setError("Unable to add train. Please check the data and try again.");
    }
  };

  return (
    <div className="admin-page">
      <h2>Train Management</h2>
      <form className="admin-form" onSubmit={handleSubmit}>
        <label>
          Train number
          <input
            value={form.trainNumber}
            onChange={(e) => setForm({ ...form, trainNumber: e.target.value })}
            required
          />
        </label>
        <label>
          Train name
          <input
            value={form.trainName}
            onChange={(e) => setForm({ ...form, trainName: e.target.value })}
            required
          />
        </label>
        <label>
          Source
          <input
            value={form.source}
            onChange={(e) => setForm({ ...form, source: e.target.value })}
            required
          />
        </label>
        <label>
          Destination
          <input
            value={form.destination}
            onChange={(e) => setForm({ ...form, destination: e.target.value })}
            required
          />
        </label>
        <label>
          Class type
          <input
            value={form.classType}
            onChange={(e) => setForm({ ...form, classType: e.target.value })}
            required
          />
        </label>
        <button type="submit">Add Train</button>
      </form>

      {success && <p className="success-message">{success}</p>}
      {error && <p className="error-message">{error}</p>}

      <section className="admin-table">
        <h3>Available Trains</h3>
        {loading ? (
          <p>Loading trains...</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Train #</th>
                <th>Name</th>
                <th>Source</th>
                <th>Destination</th>
                <th>Class</th>
              </tr>
            </thead>
            <tbody>
              {trains.map((train) => (
                <tr key={train.id}>
                  <td>{train.trainNumber}</td>
                  <td>{train.trainName}</td>
                  <td>{train.source}</td>
                  <td>{train.destination}</td>
                  <td>{train.classType}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </div>
  );
}

export default AdminTrains;
