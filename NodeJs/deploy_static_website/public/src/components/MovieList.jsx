import MovieCard from "./MovieCard";

const MovieList = ({ movies }) => {
  return (
    <div className="row mt-4">
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  );
};

export default MovieList;
