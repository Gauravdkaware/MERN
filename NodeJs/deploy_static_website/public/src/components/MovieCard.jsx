import { FaStar, FaRegStar, FaHeart, FaRegHeart } from "react-icons/fa";
import { Link } from "react-router-dom";
const MovieCard = ({ movie }) => {
  const renderStars = (rating) => {
    const stars = [];

    for (let i = 1; i <= 5; i++) {
      stars.push(
        i <= rating ? (
          <FaStar key={i} className="text-warning" />
        ) : (
          <FaRegStar key={i} className="text-secondary" />
        ),
      );
    }

    return stars;
  };

  return (
    <div className="col-md-4 col-lg-3 mb-4">
      <div className="card h-100 shadow-sm">
        <img
          src={movie.poster}
          className="card-img-top"
          alt={movie.name}
          style={{ height: "300px", objectFit: "cover" }}
        />

        <div className="card-body">
          <div className="d-flex align-items-center gap-2">
            <h5 className="card-title">
              <Link
                to={`/movies/${movie.id}`}
                className="text-decoration-none text-dark"
              >
                {movie.name}
              </Link>
            </h5>
            {movie.isFavorite ? (
              <FaHeart className="text-danger" />
            ) : (
              <FaRegHeart />
            )}
          </div>

          <p className="mb-2">
            {renderStars(movie.rating)}
            <span className="ms-2">{movie.rating}/5</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;
