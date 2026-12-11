import { useContext } from "react";
import { NavLink } from "react-router-dom";
import { MovieContext } from "../context/MovieContext";
import MovieList from "../components/MovieList";

const Favorites = () => {
  const { movieList, loading, addFavorite } = useContext(MovieContext);

  if (loading) {
    return <p className="text-center mt-5">Loading favorites...</p>;
  }

  const favoriteMovies = movieList.filter((movie) => movie.isFavorite);

  return (
    <div className="container mt-4">
      <h2 className="mb-3">Movies</h2>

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

      <h4 className="mb-4">My Favorite Movies</h4>

      {favoriteMovies.length > 0 ? (
        <MovieList movies={favoriteMovies} addFavorite={addFavorite} />
      ) : (
        <p className="text-center text-secondary mt-5">
          No favorite movies yet!
        </p>
      )}
    </div>
  );
};

export default Favorites;
