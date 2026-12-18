
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "./StaffDashboard.css";

function StaffDashboard() {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);

  const user = JSON.parse(localStorage.getItem("user") || "null");
  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchComplaints();
  }, []);

  const fetchComplaints = async () => {
    if (!user?.id) {
      alert("Please login again.");
      setLoading(false);
      return;
    }

    try {
      const response = await axios.get(
        `http://localhost:5000/api/complaints/staff/${user.id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setComplaints(response.data);
    } catch (error) {
      console.error("Error fetching staff complaints:", error);

      alert(
        error.response?.data?.message ||
        "Unable to load assigned complaints."
      );
    } finally {
      setLoading(false);
    }
  };

  const pending = complaints.filter(
    (c) => c.status === "Pending"
  ).length;

  const progress = complaints.filter(
    (c) => c.status === "In Progress"
  ).length;

  const resolved = complaints.filter(
    (c) => c.status === "Resolved"
  ).length;

  const staffName = user?.name || "Staff Member";

  const initials = staffName
    .split(" ")
    .filter(Boolean)
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="staff-layout">

      <aside className="staff-sidebar">
        <h2>ResolveIT</h2>
        <p className="staff-role">Staff Panel</p>

        <nav>
          <Link to="/staff/dashboard" className="staff-nav active">
            Dashboard
          </Link>

          <Link to="/staff/complaints" className="staff-nav">
            My Assigned Complaints
          </Link>

          <Link to="/login" className="staff-nav">
            Logout
          </Link>
        </nav>
      </aside>

      <main className="staff-main">

        <header className="staff-header">
          <div>
            <h1>Staff Dashboard</h1>
            <p>Welcome back, {staffName}!</p>
          </div>

          <div className="staff-avatar">
            {initials}
          </div>
        </header>

        <section className="staff-stats">

          <div className="staff-stat-card">
            <h3>{loading ? "..." : complaints.length}</h3>
            <p>Assigned Complaints</p>
          </div>

          <div className="staff-stat-card">
            <h3>{loading ? "..." : pending}</h3>
            <p>Pending</p>
          </div>

          <div className="staff-stat-card">
            <h3>{loading ? "..." : progress}</h3>
            <p>In Progress</p>
          </div>

          <div className="staff-stat-card">
            <h3>{loading ? "..." : resolved}</h3>
            <p>Resolved</p>
          </div>

        </section>

        <section className="staff-content">

          <div className="staff-section-heading">
            <h2>Recent Assigned Complaints</h2>

            <Link to="/staff/complaints">
              View All
            </Link>
          </div>

          <div className="staff-table-wrapper">

            <table className="staff-table">

              <thead>
                <tr>
                  <th>ID</th>
                  <th>Complaint</th>
                  <th>Student</th>
                  <th>Priority</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>

                {loading ? (
                  <tr>
                    <td colSpan="5">Loading complaints...</td>
                  </tr>
                ) : complaints.length === 0 ? (
                  <tr>
                    <td colSpan="5">
                      No complaints assigned to you yet.
                    </td>
                  </tr>
                ) : (
                  complaints.slice(0, 5).map((complaint) => (
                    <tr key={complaint._id}>

                      <td>
                        #{complaint._id.slice(-6).toUpperCase()}
                      </td>

                      <td>{complaint.title}</td>

                      <td>
                        {complaint.student?.name || "N/A"}
                      </td>

                      <td>
                        <span
                          className={`staff-priority ${(
                            complaint.priority || "medium"
                          ).toLowerCase()}`}
                        >
                          {complaint.priority}
                        </span>
                      </td>

                      <td>{complaint.status}</td>

                    </tr>
                  ))
                )}

              </tbody>

            </table>

          </div>
        </section>

      </main>
    </div>
  );
}

export default StaffDashboard;
