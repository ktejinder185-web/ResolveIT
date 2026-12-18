
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "./MyComplaints.css";

function MyComplaints() {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchComplaints = async () => {
      try {
        const user = JSON.parse(localStorage.getItem("user"));

        if (!user || !user.id) {
          alert("Please login again.");
          setLoading(false);
          return;
        }

        const response = await axios.get(
          `http://localhost:5000/api/complaints/student/${user.id}`
        );

        setComplaints(response.data);
      } catch (error) {
        console.log("Error fetching complaints:", error);
        alert("Unable to load complaints.");
      } finally {
        setLoading(false);
      }
    };

    fetchComplaints();
  }, []);

  const pending = complaints.filter(
    (c) => c.status === "Pending"
  ).length;

  const inProgress = complaints.filter(
    (c) => c.status === "In Progress"
  ).length;

  const resolved = complaints.filter(
    (c) => c.status === "Resolved"
  ).length;

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric"
    });
  };

  return (
    <div className="my-complaints-page">
      <header className="my-complaints-header">
        <Link to="/dashboard" className="complaints-logo">
          Resolve<span>IT</span>
        </Link>

        <Link to="/dashboard" className="complaints-back">
          ← Dashboard
        </Link>
      </header>

      <main className="my-complaints-container">
        <div className="my-complaints-title">
          <div>
            <p>STUDENT PORTAL / COMPLAINT HISTORY</p>
            <h1>My Complaints</h1>
            <span>View and track all your submitted complaints.</span>
          </div>

          <Link to="/submit-complaint" className="new-complaint-btn">
            + New Complaint
          </Link>
        </div>

        <div className="complaint-summary">
          <div>
            <span>Total Complaints</span>
            <h2>{complaints.length.toString().padStart(2, "0")}</h2>
          </div>

          <div>
            <span>Pending</span>
            <h2>{pending.toString().padStart(2, "0")}</h2>
          </div>

          <div>
            <span>In Progress</span>
            <h2>{inProgress.toString().padStart(2, "0")}</h2>
          </div>

          <div>
            <span>Resolved</span>
            <h2>{resolved.toString().padStart(2, "0")}</h2>
          </div>
        </div>

        <div className="complaints-list-card">
          <div className="complaints-list-heading">
            <h2>All Complaints</h2>
            <span>Recent submissions</span>
          </div>

          {loading ? (
            <p>Loading complaints...</p>
          ) : complaints.length === 0 ? (
            <p>No complaints submitted yet.</p>
          ) : (
            <div className="my-complaints-table">
              <div className="my-complaints-row my-complaints-table-head">
                <span>Complaint Details</span>
                <span>Category</span>
                <span>Date</span>
                <span>Priority</span>
                <span>Status</span>
              </div>

              {complaints.map((complaint) => (
                <div className="my-complaints-row" key={complaint._id}>
                  <div>
                    <strong>#{complaint._id.slice(-6).toUpperCase()}</strong>
                    <p>{complaint.title}</p>
                  </div>

                  <span>{complaint.category}</span>
                  <span>{formatDate(complaint.createdAt)}</span>

                  <span className={`priority ${complaint.priority.toLowerCase()}`}>
                    {complaint.priority}
                  </span>

                  <span
                    className={`complaint-status ${complaint.status.toLowerCase().replace(" ", "-")}`}
                  >
                    {complaint.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        <p className="my-complaints-note">
          Your submitted complaints and their latest status are displayed here.
        </p>
      </main>
    </div>
  );
}

export default MyComplaints;
