import axiosInstance from "./api";
export async function getMovies() {
  const res = await axiosInstance.get("/movies");

  if (res) {
    return res.data;
  } else {
    console.log("Error while fetching API ");
  }
}

export async function createMovie(data) {
  const res = await axiosInstance.post("/movies", data);

  if (res) {
    return res.data;
  } else {
    console.log("Error while creating project ");
  }
}

export async function editFavorite(id, data) {
  const res = await axiosInstance.put(`/movies/${id}`, data);

  if (res) {
    return res.data;
  } else {
    console.log("Error while editing project ");
  }
}
