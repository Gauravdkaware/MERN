import axiosInstance from "./api";
export async function getProjects() {
  const res = await axiosInstance.get("/projects");

  if (res) {
    return res.data;
  } else {
    console.log("Error while fetching API ");
  }
}

export async function addProject(data) {
  const res = await axiosInstance.post("/projects", data);

  if (res) {
    return res.data;
  } else {
    console.log("Error while creating project ");
  }
}

export async function editProject(id, data) {
  const res = await axiosInstance.put(`/projects/${id}`, data);

  if (res) {
    return res.data;
  } else {
    console.log("Error while editing project ");
  }
}

export async function deleteProject(id) {
  const res = await axiosInstance.delete(`/projects/${id}`);

  if (res) {
    return res.data;
  } else {
    console.log("Error while deleting project ");
  }
}
