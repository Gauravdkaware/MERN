import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Favorites from "./pages/Favorites";
import MovieDetails from "./pages/MovieDetails";
import AddMovie from "./pages/AddMovie";
import movies from "./data/movies";

function App() {
  const [movieList, setMovieList] = useState(() => {
    const savedMovies = localStorage.getItem("movieList");
    return savedMovies ? JSON.parse(savedMovies) : movies;
  });
  useEffect(() => {
    localStorage.setItem("movieList", JSON.stringify(movieList));
  }, [movieList]);

  const addMovie = (newMovie) => {
    setMovieList((prev) => [...prev, newMovie]);
  };
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Dashboard movies={movieList} />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route
            path="/movies/:id"
            element={<MovieDetails movies={movieList} />}
          />
          <Route path="/add-movie" element={<AddMovie addMovie={addMovie} />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
