
import { Link, useNavigate } from "react-router-dom";

function UserDashboard() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="dashboard">

      <nav className="navbar">
        <h2>LoginAuth</h2>

        <div className="nav-links">
          <Link to="/dashboard">Home</Link>
          <Link to="/profile">My Profile</Link>
          <Link to="/files">File Management</Link>

          <button onClick={handleLogout}>
            Logout
          </button>
        </div>
      </nav>

      <div className="dashboard-content">

        <h1>Welcome, {user.name || "User"}!</h1>
        <p>You have successfully logged in.</p>

        <div className="dashboard-card">
          <h2>User Information</h2>

          <p>
            <strong>Name:</strong> {user.name || "Not available"}
          </p>

          <p>
            <strong>Email:</strong> {user.email || "Not available"}
          </p>

          <p>
            <strong>Role:</strong> {user.role || "Not available"}
          </p>

          <p>
            <strong>Status:</strong> Logged In
          </p>
        </div>

        <div className="dashboard-options">

          <Link to="/profile" className="option-card">
            <h2>My Profile</h2>
            <p>View and update your personal information.</p>
            <span>Manage Profile →</span>
          </Link>

          <Link to="/files" className="option-card">
            <h2>File Management</h2>
            <p>Upload, view and download your documents.</p>
            <span>Manage Files →</span>
          </Link>

        </div>

      </div>
    </div>
  );
}

export default UserDashboard;
