import { useEffect, useState } from "react";
import { getTrainStatistics } from "../services/adminService";
import "../styles/AdminManagement.css";

function AdminTrainReports() {
  const [trains, setTrains] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getTrainStatistics()
      .then((res) => setTrains(res.data))
      .catch(() => setError("Unable to load train statistics."))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="admin-page">
      <h2>Train Statistics & Performance</h2>
      {loading && <p>Loading statistics...</p>}
      {error && <p>{error}</p>}
      {!loading && !error && (
        <section className="admin-table">
          <table>
            <thead>
              <tr>
                <th>Train #</th>
                <th>Train Name</th>
                <th>Total Bookings</th>
                <th>Cancellations</th>
                <th>Success Rate</th>
              </tr>
            </thead>
            <tbody>
              {trains.map((train) => {
                const total = train.totalBookings + train.cancelledBookings;
                const rate =
                  total > 0 ? ((train.totalBookings / total) * 100).toFixed(2) : "N/A";
                return (
                  <tr key={train.trainNumber}>
                    <td>{train.trainNumber}</td>
                    <td>{train.trainName}</td>
                    <td>{train.totalBookings}</td>
                    <td>{train.cancelledBookings}</td>
                    <td>{rate}%</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </section>
      )}
    </div>
  );
}

export default AdminTrainReports;
