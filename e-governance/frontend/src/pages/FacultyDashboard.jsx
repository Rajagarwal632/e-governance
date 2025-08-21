import React, { useState, useEffect } from "react";
import axios from "axios";

const FacultyDashboard = () => {
  const [facultyList, setFacultyList] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    department: "",
    publications: "",
  });
  const [loading, setLoading] = useState(false);

  // Get JWT token
  const token = localStorage.getItem("token");

  // Create axios instance
  const axiosInstance = axios.create({
    baseURL: "http://localhost:5000/api",
    headers: token ? { Authorization: `Bearer ${token}` } : {},
  });

  // Fetch all faculty records
  useEffect(() => {
    const fetchFaculty = async () => {
      if (!token) {
        console.warn("⚠️ No token found. Please login first.");
        return;
      }
      setLoading(true);
      try {
        const res = await axiosInstance.get("/faculty");
        setFacultyList(res.data);
      } catch (err) {
        console.error("❌ Error fetching faculty data:", err.response?.data || err.message);
        if (err.response?.status === 401) {
          alert("Session expired or unauthorized. Please login again.");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchFaculty();
  }, [token]);

  // Handle input
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.department || !formData.publications) {
      alert("⚠️ Please fill all fields");
      return;
    }

    if (!token) {
      alert("⚠️ No token found. Please login first.");
      return;
    }

    try {
      const res = await axiosInstance.post("/faculty", {
        name: formData.name.trim(),
        department: formData.department.trim(),
        publications: Number(formData.publications),
      });

      setFacultyList((prev) => [...prev, res.data]);
      setFormData({ name: "", department: "", publications: "" });
      alert("✅ Record added successfully!");
    } catch (err) {
      console.error("❌ Error adding record:", err.response?.data || err.message);
      if (err.response?.status === 401) {
        alert("Unauthorized! Please login again.");
      } else {
        alert(`❌ Failed to add record: ${err.response?.data?.message || err.message}`);
      }
    }
  };

  return (
    <div className="container mt-4">
      <h2>Faculty Dashboard</h2>
      <p>Faculty can add and view their records here.</p>

      {/* Add Record Form */}
      <div className="card p-3 mb-4">
        <h4>Add Faculty Record</h4>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="form-control"
              placeholder="Enter faculty name"
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Department</label>
            <input
              type="text"
              name="department"
              value={formData.department}
              onChange={handleChange}
              className="form-control"
              placeholder="Enter department"
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Publications</label>
            <input
              type="number"
              name="publications"
              value={formData.publications}
              onChange={handleChange}
              className="form-control"
              placeholder="Enter publications count"
              required
            />
          </div>

          <button type="submit" className="btn btn-primary">
            Add Record
          </button>
        </form>
      </div>

      {/* Faculty List */}
      {loading ? (
        <p>Loading faculty data...</p>
      ) : (
        <table className="table table-striped mt-3">
          <thead>
            <tr>
              <th>Name</th>
              <th>Department</th>
              <th>Publications</th>
            </tr>
          </thead>
          <tbody>
            {facultyList.map((f) => (
              <tr key={f._id}>
                <td>{f.name}</td>
                <td>{f.department}</td>
                <td>{f.publications}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default FacultyDashboard;
