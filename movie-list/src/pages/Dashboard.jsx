import MovieList from "../components/MovieList";
import { useNavigate } from "react-router-dom";

const Dashboard = ({ movies }) => {
  const navigate = useNavigate();
  return (
    <>
      <div className="container mt-4">
        <div className="d-flex justify-content-between align-items-center">
          <h2 className="container mt-4">All Movies</h2>
          <button
            className="btn btn-primary"
            onClick={() => navigate("/add-movie")}
          >
            + Add Movie
          </button>
        </div>
        <MovieList movies={movies} />
      </div>
    </>
  );
};

export default Dashboard;
