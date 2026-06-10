import { useState } from "react";
import { searchTrains } from "../services/trainService";
import { Link } from "react-router-dom";
import "../styles/TrainSearch.css";

function TrainSearch() {
  const [filters, setFilters] = useState({
    source: "",
    destination: "",
    classType: "",
  });
  const [trains, setTrains] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSearched(true);

    try {
      const res = await searchTrains(filters.source, filters.destination, filters.classType);
      setTrains(res.data || []);
    } catch (err) {
      setTrains([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="search-page">
      <section className="search-hero">
        <div className="search-hero-copy">
          <span className="hero-badge">Train Search</span>
          <h2>Find the perfect trip in seconds</h2>
          <p>Search available trains, compare schedules, and book the best route for your journey.</p>
        </div>
      </section>

      <div className="search-content">
        <form className="search-form" onSubmit={handleSearch}>
        <label>
          Source
          <input
            type="text"
            placeholder="Enter source city"
            value={filters.source}
            onChange={(e) => setFilters({ ...filters, source: e.target.value })}
          />
        </label>

        <label>
          Destination
          <input
            type="text"
            placeholder="Enter destination city"
            value={filters.destination}
            onChange={(e) => setFilters({ ...filters, destination: e.target.value })}
          />
        </label>

        <label>
          Class (optional)
          <input
            type="text"
            placeholder="e.g., AC, Sleeper"
            value={filters.classType}
            onChange={(e) => setFilters({ ...filters, classType: e.target.value })}
          />
        </label>

        <button type="submit">Search Trains</button>
      </form>

        {searched && !loading && (
          <div className="results-summary">
            <p>{trains.length} train{trains.length === 1 ? "" : "s"} found</p>
          </div>
        )}
      </div>

      {loading && <p>Searching trains...</p>}

      {searched && !loading && (
        <div className="train-results">
          <h3>Available Trains</h3>
          {trains.length === 0 ? (
            <p>No trains found matching your criteria.</p>
          ) : (
            <div className="train-list">
              {trains.map((train) => (
                <div key={train.id} className="train-card">
                  <p>
                    <strong>Train #:</strong> {train.trainNumber}
                  </p>
                  <p>
                    <strong>Train Name:</strong> {train.trainName}
                  </p>
                  <p>
                    <strong>Route:</strong> {train.source} → {train.destination}
                  </p>
                  <p>
                    <strong>Class:</strong> {train.classType}
                  </p>
                  <Link to="/reservation" className="book-btn">
                    Book Ticket
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default TrainSearch;
