import { useAuth } from "../context/AuthContext";

function Topbar() {
  const { user, logout } = useAuth();

  return (
    <nav className="navbar navbar-light bg-light px-3">
      <span className="navbar-text">
        Logged in as <b>{user?.role}</b>
      </span>
      <button className="btn btn-outline-danger" onClick={logout}>
        Logout
      </button>
    </nav>
  );
}

export default Topbar;
