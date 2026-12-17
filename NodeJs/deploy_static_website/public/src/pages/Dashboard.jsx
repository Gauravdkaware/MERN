import MovieList from "../components/MovieList";
import { useNavigate, NavLink } from "react-router-dom";
import { useContext } from "react";
import { MovieContext } from "../context/MovieContext";

const Dashboard = () => {
  const { movieList, loading } = useContext(MovieContext);
  const navigate = useNavigate();

  if (loading) return <p>Loading movies...</p>;

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2>Movies</h2>

        <button
          className="btn btn-primary btn-sm"
          onClick={() => navigate("/add-movie")}
        >
          + Add Movie
        </button>
      </div>

      {/* Navigation tabs */}
      <ul className="nav nav-tabs mb-4">
        <li className="nav-item">
          <NavLink to="/" end className="nav-link">
            All Movies
          </NavLink>
        </li>

        <li className="nav-item">
          <NavLink to="/favorites" className="nav-link">
            Favorites
          </NavLink>
        </li>
      </ul>

      <MovieList movies={movieList} />
    </div>
  );
};

export default Dashboard;
