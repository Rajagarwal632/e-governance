import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div className="bg-dark text-white p-3 vh-100" style={{ width: "220px" }}>
      <h4>E-Gov</h4>
      <ul className="nav flex-column">
        <li className="nav-item">
          <Link className="nav-link text-white" to="/admin">Admin</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link text-white" to="/faculty">Faculty</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link text-white" to="/hod">HOD</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link text-white" to="/iqac">IQAC</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link text-white" to="/reports">Reports</Link>
        </li>
      </ul>
    </div>
  );
}

export default Sidebar;
