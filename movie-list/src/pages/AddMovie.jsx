import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { MovieContext } from "../context/MovieContext";

const AddMovie = () => {
  const { addMovie } = useContext(MovieContext);
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    rating: "",
    description: "",
    poster: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newMovie = {
      ...formData,
      rating: Number(formData.rating),
      isFavorite: false,
    };

    try {
      await addMovie(newMovie);
      toast.success("Movie added successfully!");
      navigate("/");
    } catch (error) {
      toast.error("Failed to add movie");
    }
  };
  return (
    <div className="container mt-5">
      <h2 className="mb-4">Add New Movie</h2>

      <form onSubmit={handleSubmit}>
        <div className="row">
          <div className="col-md-6 mb-3">
            <label className="form-label">Movie Name</label>
            <input
              type="text"
              name="name"
              className="form-control"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="col-md-6 mb-3">
            <label className="form-label">Rating</label>
            <input
              type="number"
              name="rating"
              className="form-control"
              min="0"
              max="5"
              step="0.5"
              value={formData.rating}
              onChange={handleChange}
              required
            />
          </div>

          <div className="col-12 mb-3">
            <label className="form-label">Poster Image URL</label>
            <input
              type="url"
              name="poster"
              className="form-control"
              value={formData.poster}
              onChange={handleChange}
              required
            />
          </div>

          <div className="col-12 mb-3">
            <label className="form-label">Description</label>
            <textarea
              name="description"
              className="form-control"
              rows="4"
              value={formData.description}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <button type="submit" className="btn btn-primary">
          Add Movie
        </button>

        <button
          type="button"
          className="btn btn-secondary ms-2"
          onClick={() => navigate("/")}
        >
          Cancel
        </button>
      </form>
    </div>
  );
};

export default AddMovie;
