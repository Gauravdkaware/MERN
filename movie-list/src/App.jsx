import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Favorites from "./pages/Favorites";
import MovieDetails from "./pages/MovieDetails";
import AddMovie from "./pages/AddMovie";
import { MovieProvider } from "./context/MovieContext";

function App() {
  return (
    <>
      <MovieProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/favorites" element={<Favorites />} />
            <Route path="/movies/:id" element={<MovieDetails />} />
            <Route path="/add-movie" element={<AddMovie />} />
          </Routes>
        </BrowserRouter>
      </MovieProvider>
    </>
  );
}

export default App;
