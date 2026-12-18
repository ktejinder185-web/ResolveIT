
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "./MyAssignedComplaints.css";

function MyAssignedComplaints() {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);

  const user = JSON.parse(localStorage.getItem("user") || "null");
  const token = localStorage.getItem("token");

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
      console.error("Fetch assigned complaints error:", error);
      alert(
        error.response?.data?.message ||
        "Unable to load assigned complaints."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchComplaints();
  }, []);

  const handleStatusChange = async (id, newStatus) => {
    try {
      await axios.patch(
        `http://localhost:5000/api/complaints/${id}/status`,
        { status: newStatus },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setComplaints((previous) =>
        previous.map((complaint) =>
          complaint._id === id
            ? { ...complaint, status: newStatus }
            : complaint
        )
      );

      alert("Complaint status updated successfully!");
    } catch (error) {
      console.error("Status update error:", error);
      alert(
        error.response?.data?.message ||
        error.response?.data?.error ||
        "Failed to update complaint status."
      );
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

  return (
    <div className="assigned-page">
      <header className="assigned-header">
        <div>
          <h1>My Assigned Complaints</h1>
          <p>View and update the complaints assigned to you.</p>
        </div>

        <Link to="/staff/dashboard" className="assigned-back">
          Back to Dashboard
        </Link>
      </header>

      <div className="assigned-summary">
        <div className="assigned-card">
          <h3>{complaints.length}</h3>
          <p>Total Assigned</p>
        </div>

        <div className="assigned-card">
          <h3>{pending}</h3>
          <p>Pending</p>
        </div>

        <div className="assigned-card">
          <h3>{progress}</h3>
          <p>In Progress</p>
        </div>

        <div className="assigned-card">
          <h3>{resolved}</h3>
          <p>Resolved</p>
        </div>
      </div>

      <section className="assigned-table-section">
        <h2>Complaint Details</h2>

        <div className="assigned-table-scroll">
          <table className="assigned-table">
            <thead>
              <tr>
                <th>Complaint ID</th>
                <th>Student</th>
                <th>Title</th>
                <th>Category</th>
                <th>Priority</th>
                <th>Status</th>
                <th>Update Status</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="7">Loading complaints...</td>
                </tr>
              ) : complaints.length === 0 ? (
                <tr>
                  <td colSpan="7">No complaints assigned to you yet.</td>
                </tr>
              ) : (
                complaints.map((complaint) => (
                  <tr key={complaint._id}>
                    <td>
                      #{complaint._id.slice(-6).toUpperCase()}
                    </td>

                    <td>
                      {complaint.student?.name || "N/A"}
                    </td>

                    <td>{complaint.title}</td>
                    <td>{complaint.category}</td>

                    <td>
                      <span
                        className={`assigned-priority ${complaint.priority.toLowerCase()}`}
                      >
                        {complaint.priority}
                      </span>
                    </td>

                    <td>{complaint.status}</td>

                    <td>
                      <select
                        value={complaint.status}
                        onChange={(e) =>
                          handleStatusChange(
                            complaint._id,
                            e.target.value
                          )
                        }
                        disabled={complaint.status === "Rejected"}
                      >
                        <option value="Pending">Pending</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Resolved">Resolved</option>
                      </select>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      <p className="assigned-note">
        Complaint updates are saved in the database.
      </p>
    </div>
  );
}

export default MyAssignedComplaints;
