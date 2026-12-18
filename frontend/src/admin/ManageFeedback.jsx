
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "./ManageFeedback.css";

function ManageFeedback() {
  const [feedbacks, setFeedbacks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFeedback();
  }, []);

  async function fetchFeedback() {
    try {
      const response = await axios.get(
        "http://localhost:5000/api/feedback"
      );

      setFeedbacks(response.data);
    } catch (error) {
      console.error("Error fetching feedback:", error);
      alert("Unable to load feedback.");
    } finally {
      setLoading(false);
    }
  }

  const averageRating =
    feedbacks.length > 0
      ? (
          feedbacks.reduce((total, item) => total + item.rating, 0) /
          feedbacks.length
        ).toFixed(1)
      : "0.0";

  const formatDate = (date) =>
    new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric"
    });

  return (
    <div className="manage-feedback-page">
      <header className="manage-feedback-header">
        <Link to="/admin/dashboard" className="manage-feedback-logo">
          Resolve<span>IT</span>
        </Link>

        <Link to="/admin/dashboard" className="manage-feedback-back">
          ← Admin Dashboard
        </Link>
      </header>

      <main className="manage-feedback-container">
        <div className="manage-feedback-heading">
          <div>
            <p>ADMIN PORTAL / FEEDBACK MANAGEMENT</p>
            <h1>Student Feedback</h1>
            <span>View feedback submitted by registered students.</span>
          </div>

          <div className="manage-feedback-stats">
            <div>
              <span>Total Feedback</span>
              <strong>{feedbacks.length}</strong>
            </div>

            <div>
              <span>Average Rating</span>
              <strong>★ {averageRating}/5</strong>
            </div>
          </div>
        </div>

        <section className="manage-feedback-card">
          <div className="manage-feedback-title">
            <h2>All Student Feedback</h2>
            <p>Latest feedback appears first.</p>
          </div>

          {loading ? (
            <p className="manage-feedback-empty">Loading feedback...</p>
          ) : feedbacks.length === 0 ? (
            <p className="manage-feedback-empty">No feedback submitted yet.</p>
          ) : (
            <div className="manage-feedback-table-scroll">
              <table>
                <thead>
                  <tr>
                    <th>Student</th>
                    <th>Email</th>
                    <th>Category</th>
                    <th>Rating</th>
                    <th>Comments</th>
                    <th>Date</th>
                  </tr>
                </thead>

                <tbody>
                  {feedbacks.map((item) => (
                    <tr key={item._id}>
                      <td>{item.student?.name || "Unknown"}</td>
                      <td>{item.student?.email || "Not available"}</td>
                      <td>{item.category}</td>
                      <td>
                        <span className="manage-feedback-rating">
                          {"★".repeat(item.rating)}
                          {"☆".repeat(5 - item.rating)}
                        </span>
                        <small> {item.rating}/5</small>
                      </td>
                      <td>{item.comment}</td>
                      <td>{formatDate(item.createdAt)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default ManageFeedback;

