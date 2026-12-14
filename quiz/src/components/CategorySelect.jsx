import React from "react";

const CategorySelect = ({ category, onCategoryChange }) => {
  return (
    <div className="mb-3">
      <label className="form-label">Select Category</label>
      <select
        className="form-select"
        value={category}
        onChange={(e) => onCategoryChange(e.target.value)}
      >
        <option value="">Choose Category</option>
        <option value="React">React</option>
        <option value="Node.js">Node.js</option>
        <option value="MongoDB">MongoDB</option>
        <option value="Express.js">Express.js</option>
      </select>
    </div>
  );
};

export default CategorySelect;
