import { createContext, useState, useEffect } from "react";
import { getMovies, createMovie, editFavorite } from "../api/movieAPI";

export const MovieContext = createContext();
export const MovieProvider = ({ children }) => {
  const [movieList, setMovieList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getMovies();
        setMovieList(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const addMovie = async (newMovie) => {
    try {
      const savedMovie = await createMovie(newMovie);
      setMovieList((prev) => [...prev, savedMovie]);
    } catch (error) {
      console.error(error);
      throw error;
    }
  };

  const addFavorite = async (id) => {
    const movie = movieList.find((item) => item.id === id);

    if (!movie) return;

    const updatedMovie = {
      ...movie,
      isFavorite: !movie.isFavorite,
    };

    try {
      const savedMovie = await editFavorite(id, updatedMovie);
      setMovieList((prev) =>
        prev.map((item) => (item.id === id ? savedMovie : item)),
      );
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <MovieContext.Provider
      value={{ movieList, loading, addMovie, addFavorite }}
    >
      {children}
    </MovieContext.Provider>
  );
};
