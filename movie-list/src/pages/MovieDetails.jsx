import { useParams, useNavigate } from "react-router-dom";
import { FaStar, FaRegStar } from "react-icons/fa";

const MovieDetails = ({ movies }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const movie = movies.find((item) => item.id === Number(id));
  if (!movie) {
    return (
      <div className="container mt-5 text-center">
        <h2>Movie Not Found</h2>
        <button className="btn btn-primary mt-3" onClick={() => navigate("/")}>
          Back to Movies
        </button>
      </div>
    );
  }
  const renderStars = (rating) => {
    const stars = [];

    for (let i = 1; i <= 5; i++) {
      stars.push(
        i <= Math.floor(rating) ? (
          <FaStar key={i} className="text-warning me-1" />
        ) : (
          <FaRegStar key={i} className="text-secondary me-1" />
        ),
      );
    }

    return stars;
  };
  return (
    <div className="container mt-5">
      <button
        className="btn btn-outline-secondary mb-4"
        onClick={() => navigate(-1)}
      >
        ← Back
      </button>

      <div className="row">
        <div className="col-md-4 mb-4">
          <img
            src={movie.poster}
            alt={movie.name}
            className="img-fluid rounded shadow"
            style={{ width: "100%", maxHeight: "500px", objectFit: "cover" }}
          />
        </div>

        <div className="col-md-8">
          <h2 className="mb-3">{movie.name}</h2>

          <h5 className="mb-3">
            {renderStars(movie.rating)}
            <span className="ms-2">{movie.rating}/5</span>
          </h5>

          <hr />

          <h4>Description</h4>
          <p className="text-secondary">{movie.description}</p>
        </div>
      </div>
    </div>
  );
};

export default MovieDetails;
