import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home-page">
      <h2>Welcome to the Online Reservation System</h2>
      <p>
        Use the dashboard to create and manage your reservations.
      </p>
      <Link to="/dashboard">Go to Dashboard</Link>
    </div>
  );
}

export default Home;
