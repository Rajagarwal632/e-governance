import React, { useState, useEffect } from "react";
import axios from "axios";

const IQACDashboard = () => {
  const [facultyList, setFacultyList] = useState([]);
  const token = localStorage.getItem("token");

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

  // Verify record
  const handleVerify = async (id) => {
    try {
      const res = await axios.put(
        `http://localhost:5000/api/iqac/verify/${id}`,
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
      <h2>IQAC Dashboard</h2>
      <p>Verify approved faculty records</p>

      <table className="table table-striped mt-3">
        <thead>
          <tr>
            <th>Name</th>
            <th>Department</th>
            <th>Publications</th>
            <th>HOD Status</th>
            <th>IQAC Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {facultyList.map((f) => (
            <tr key={f._id}>
              <td>{f.name}</td>
              <td>{f.department}</td>
              <td>{f.publications}</td>
              <td>{f.status}</td>
              <td>{f.iqacStatus}</td>
              <td>
                {f.status === "Approved" && f.iqacStatus !== "Verified" && (
                  <button className="btn btn-primary" onClick={() => handleVerify(f._id)}>
                    Verify
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default IQACDashboard;
