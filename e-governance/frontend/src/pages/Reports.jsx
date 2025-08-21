import React, { useState, useEffect } from "react";
import axios from "axios";

const Reports = () => {
  const [facultyList, setFacultyList] = useState([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchReports = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/reports", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setFacultyList(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchReports();
  }, [token]);

  return (
    <div className="container mt-4">
      <h2>Reports</h2>
      <p>All faculty records with HOD and IQAC status</p>

      <table className="table table-striped mt-3">
        <thead>
          <tr>
            <th>Name</th>
            <th>Department</th>
            <th>Publications</th>
            <th>HOD Status</th>
            <th>IQAC Status</th>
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
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Reports;
