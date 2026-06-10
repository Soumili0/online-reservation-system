import { useEffect, useState } from "react";
import { getDailyReports } from "../services/adminService";
import "../styles/AdminManagement.css";

function AdminReports() {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getDailyReports()
      .then((res) => setReports(res.data))
      .catch(() => setError("Unable to load reports."))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="admin-page">
      <h2>Daily Booking Reports</h2>
      {loading && <p>Loading reports...</p>}
      {error && <p>{error}</p>}
      {!loading && !error && (
        <section className="admin-table">
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Total Bookings</th>
                <th>Cancellations</th>
              </tr>
            </thead>
            <tbody>
              {reports.map((report) => (
                <tr key={report.date}>
                  <td>{report.date}</td>
                  <td>{report.totalBookings}</td>
                  <td>{report.totalCancellations}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}
    </div>
  );
}

export default AdminReports;
