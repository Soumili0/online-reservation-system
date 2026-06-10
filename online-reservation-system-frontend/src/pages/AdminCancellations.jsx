import { useEffect, useState } from "react";
import { getAdminCancellations } from "../services/adminService";

function AdminCancellations() {
  const [cancellations, setCancellations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getAdminCancellations()
      .then((res) => setCancellations(res.data))
      .catch(() => setError("Unable to load cancellations."))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="admin-page">
      <h2>Cancellation Records</h2>
      {loading && <p>Loading cancellations...</p>}
      {error && <p>{error}</p>}
      {!loading && !error && (
        <div className="admin-table">
          <table>
            <thead>
              <tr>
                <th>PNR</th>
                <th>Cancelled By</th>
                <th>Reason</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {cancellations.map((item) => (
                <tr key={item.id}>
                  <td>{item.pnrNumber}</td>
                  <td>{item.cancelledBy}</td>
                  <td>{item.reason}</td>
                  <td>{item.cancellationDate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default AdminCancellations;
