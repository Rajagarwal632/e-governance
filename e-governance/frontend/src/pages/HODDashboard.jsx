import React, { useState, useEffect } from "react";
import axios from "axios";

const HODDashboard = () => {
  const [facultyList, setFacultyList] = useState([]);
  const token = localStorage.getItem("token");

  // Fetch all faculty records
  useEffect(() => {
    const fetchFaculty = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/faculty", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setFacultyList(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchFaculty();
  }, [token]);

  // Approve a record
  const handleApprove = async (id) => {
    try {
      const res = await axios.put(
        `http://localhost:5000/api/hod/approve/${id}`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setFacultyList(facultyList.map(f => f._id === id ? res.data : f));
    } catch (err) {
      console.error(err);
    }
  };

  // Reject a record
  const handleReject = async (id) => {
    try {
      const res = await axios.put(
        `http://localhost:5000/api/hod/reject/${id}`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setFacultyList(facultyList.map(f => f._id === id ? res.data : f));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="container mt-4">
      <h2>HOD Dashboard</h2>
      <p>Approve or reject faculty records</p>

      <table className="table table-striped mt-3">
        <thead>
          <tr>
            <th>Name</th>
            <th>Department</th>
            <th>Publications</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {facultyList.map((f) => (
            <tr key={f._id}>
              <td>{f.name}</td>
              <td>{f.department}</td>
              <td>{f.publications}</td>
              <td>{f.status}</td>
              <td>
                <button className="btn btn-success me-2" onClick={() => handleApprove(f._id)}>Approve</button>
                <button className="btn btn-danger" onClick={() => handleReject(f._id)}>Reject</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default HODDashboard;
