import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

function ProjectForm({ initialData, onSubmit, method = "POST" }) {
  const [formData, setFormData] = useState({
    ProjectName: initialData?.ProjectName || "",
    Details: initialData?.Details || "",
    startDate: initialData?.startDate || "",
    EndDate: initialData?.EndDate || "",
    priority: initialData?.priority || "Medium",
    Department: initialData?.Department || "Backend",
    status: initialData?.status || "Pending",
  });

  const navigate = useNavigate();
  const location = useLocation();

  const { departments, priorities, statuses } = location.state || {};

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3>{method === "POST" ? "Add Project" : "Update Project"}</h3>

        <button className="btn btn-primary" onClick={() => navigate(-1)}>
          ← Back
        </button>
      </div>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label>Project Name</label>
          <input
            type="text"
            name="ProjectName"
            className="form-control"
            value={formData.ProjectName}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label>Details</label>
          <textarea
            name="Details"
            className="form-control"
            value={formData.Details}
            onChange={handleChange}
          />
        </div>

        <div className="row">
          <div className="col-md-6 mb-3">
            <label>Start Date</label>
            <input
              type="date"
              name="startDate"
              className="form-control"
              value={formData.startDate}
              onChange={handleChange}
              required
            />
          </div>

          <div className="col-md-6 mb-3">
            <label>End Date</label>
            <input
              type="date"
              name="EndDate"
              className="form-control"
              value={formData.EndDate}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="mb-3">
          <label>Priority</label>
          <select
            name="priority"
            className="form-select"
            onChange={handleChange}
          >
            {priorities?.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div className="mb-3">
          <label>Department</label>
          <select
            name="department"
            className="form-select"
            onChange={handleChange}
          >
            {departments?.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div className="mb-3">
          <label>Status</label>
          <select name="status" className="form-select" onChange={handleChange}>
            {statuses?.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <button type="submit" className="btn btn-primary">
          {method === "POST" ? "Create Project" : "Update Project"}
        </button>
      </form>
    </div>
  );
}

export default ProjectForm;
