import { useEffect, useState } from "react";
import {
  getProjects,
  addProject,
  editProject,
  deleteProject,
} from "../API/projectAPI";
import { useNavigate } from "react-router-dom";
import ProjectModal from "./ProjectModal";
import { toast } from "react-toastify";
import { FaEdit, FaTrash } from "react-icons/fa";

const ProjectList = () => {
  const [projects, setProjects] = useState([]);

  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("");
  const [priority, setPriority] = useState("");
  const [status, setStatus] = useState("");

  const projectsPerPage = 10;
  const [currentPage, setCurrentPage] = useState(1);

  async function fetchProjects() {
    const data = await getProjects();
    setProjects(data);
  }

  useEffect(() => {
    fetchProjects();
  }, []);

  // Unique dropdown values
  const departments = [
    ...new Set(projects.map((p) => p.Department).filter(Boolean)),
  ];
  const priorities = [
    ...new Set(projects.map((p) => p.priority).filter(Boolean)),
  ];
  const statuses = [...new Set(projects.map((p) => p.status).filter(Boolean))];

  // Apply filters
  const filteredProjects = projects.filter((project) => {
    const matchesSearch =
      (project.ProjectName || "")
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      (project.Details || "").toLowerCase().includes(search.toLowerCase());

    const matchesDepartment = !department || project.Department === department;
    const matchesPriority = !priority || project.priority === priority;
    const matchesStatus = !status || project.status === status;

    return (
      matchesSearch && matchesDepartment && matchesPriority && matchesStatus
    );
  });

  // Pagination
  const numOfPages = Math.ceil(filteredProjects.length / projectsPerPage);
  const startIndex = (currentPage - 1) * projectsPerPage;
  const endIndex = currentPage * projectsPerPage;
  const currentProjects = filteredProjects.slice(startIndex, endIndex);

  // Reset page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [search, department, priority, status]);

  // Open Add form
  // const navigate = useNavigate();

  // Open Add Modal
  const [showModal, setShowModal] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [selectedId, setSelectedId] = useState(null);

  const initialFormData = {
    ProjectName: "",
    Details: "",
    priority: "",
    Department: "",
    status: "",
    startDate: "",
    EndDate: "",
  };

  const [formData, setFormData] = useState(initialFormData);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleAdd = () => {
    setIsEdit(false);
    setSelectedId(null);
    setFormData(initialFormData);
    setShowModal(true);
  };

  const handleEdit = (id, item) => {
    setIsEdit(true);
    setSelectedId(id);
    setFormData(item);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    try {
      await deleteProject(id);
      toast.success("Project deleted successfully!");
      fetchProjects();
    } catch (error) {
      toast.error("Failed to delete project!");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (isEdit) {
        await editProject(selectedId, formData);
        toast.success("Project updated successfully!");
      } else {
        await addProject(formData);
        toast.success("Project created successfully!");
      }

      setShowModal(false);

      // Refresh project list
      fetchProjects();
    } catch (error) {
      console.error("Error saving project:", error);
      toast.error("Something went wrong!");
    }
  };

  return (
    <>
      <div className="container mt-4">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h2 className="mb-0">Project List</h2>

          {/* <button
            className="btn btn-primary"
            onClick={() =>
              navigate("/projects/add", {
                state: {
                  departments,
                  priorities,
                  statuses,
                },
              })
            }
          >
            + Add Project
          </button> */}
          <button className="btn btn-primary" onClick={handleAdd}>
            + Add Project
          </button>
        </div>
        {/* Filters */}
        <div className="row mb-3">
          <div className="col-md-3 mb-2">
            <input
              type="text"
              className="form-control"
              placeholder="Search projects..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="col-md-3 mb-2">
            <select
              className="form-select"
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
            >
              <option value="">All Departments</option>
              {departments.map((dept) => (
                <option key={dept} value={dept}>
                  {dept}
                </option>
              ))}
            </select>
          </div>
          <div className="col-md-3 mb-2">
            <select
              className="form-select"
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
            >
              <option value="">All Priorities</option>
              {priorities.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>
          <div className="col-md-3 mb-2">
            <select
              className="form-select"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="">All Statuses</option>
              {statuses.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>
        </div>
        <table className="table table-hover">
          <thead className="table-dark">
            <tr>
              <th>ID</th>
              <th>Project Name</th>
              <th>Project Details</th>
              <th>Department</th>
              <th>Priority</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {currentProjects.length > 0 ? (
              currentProjects.map((project, i) => (
                <tr key={project.id}>
                  <td>{startIndex + i + 1}</td>
                  <td>{project.ProjectName}</td>
                  <td>
                    <div className="details-text" title={project.Details}>
                      {project.Details}
                    </div>
                  </td>
                  <td>{project.Department}</td>
                  <td>{project.priority}</td>
                  <td>{project.status}</td>
                  <td>
                    <button
                      className="btn btn-sm btn-outline-primary me-2"
                      onClick={() => handleEdit(project.id, project)}
                      title="Edit Project"
                    >
                      <FaEdit />
                    </button>

                    <button
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => handleDelete(project.id)}
                      title="Delete Project"
                    >
                      <FaTrash />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="text-center">
                  No projects found
                </td>
              </tr>
            )}
          </tbody>
        </table>

        <div className="d-flex justify-content-between align-items-center mt-3">
          <span>
            Showing {filteredProjects.length === 0 ? 0 : startIndex + 1} to
            {Math.min(endIndex, filteredProjects.length)} of
            {filteredProjects.length}
          </span>
          <nav>
            <ul className="pagination mb-0">
              <li
                className={`page-item ${currentPage === 1 ? "disabled" : ""}`}
              >
                <button
                  className="page-link"
                  onClick={() => setCurrentPage(currentPage - 1)}
                  disabled={currentPage === 1}
                >
                  Previous
                </button>
              </li>
              {Array.from({ length: numOfPages }, (_, index) => (
                <li
                  key={index}
                  className={`page-item ${currentPage === index + 1 ? "active" : ""}`}
                >
                  <button
                    className="page-link"
                    onClick={() => setCurrentPage(index + 1)}
                  >
                    {index + 1}
                  </button>
                </li>
              ))}
              <li
                className={`page-item ${currentPage === numOfPages || numOfPages === 0 ? "disabled" : ""}`}
              >
                <button
                  className="page-link"
                  onClick={() => setCurrentPage(currentPage + 1)}
                  disabled={currentPage === numOfPages || numOfPages === 0}
                >
                  Next
                </button>
              </li>
            </ul>
          </nav>
        </div>

        {/* PROJECT MODAL */}
        <ProjectModal
          show={showModal}
          handleClose={() => setShowModal(false)}
          handleSubmit={handleSubmit}
          formData={formData}
          handleChange={handleChange}
          isEdit={isEdit}
          departments={departments}
          priorities={priorities}
          statuses={statuses}
        />
      </div>
    </>
  );
};

export default ProjectList;
