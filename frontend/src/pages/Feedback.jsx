
import { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "./Feedback.css";

function Feedback() {
  const [rating, setRating] = useState(0);
  const [category, setCategory] = useState("Complaint Resolution");
  const [comment, setComment] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (rating === 0) {
      alert("Please select a rating.");
      return;
    }

    if (!comment.trim()) {
      alert("Please enter your feedback.");
      return;
    }

    try {
      const user = JSON.parse(localStorage.getItem("user") || "null");

      if (!user || !user.id) {
        alert("Please login again to submit feedback.");
        return;
      }

      setLoading(true);

      const response = await axios.post(
        "http://localhost:5000/api/feedback",
        {
          student: user.id,
          category,
          rating,
          comment: comment.trim()
        }
      );

      alert(response.data.message || "Feedback submitted successfully!");

      setSubmitted(true);
      setRating(0);
      setComment("");
      setCategory("Complaint Resolution");

    } catch (error) {
      console.error("Feedback error:", error);
      alert(
        error.response?.data?.message ||
        "Unable to submit feedback. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="feedback-page">
      <div className="feedback-header">
        <div>
          <h1>Student Feedback</h1>
          <p>Share your experience with ResolveIT.</p>
        </div>

        <Link to="/dashboard" className="feedback-back">
          Back to Dashboard
        </Link>
      </div>

      <div className="feedback-container">
        {submitted ? (
          <div className="feedback-success">
            <div className="success-icon">✓</div>
            <h2>Thank You!</h2>
            <p>Your feedback has been submitted successfully.</p>
            <button onClick={() => setSubmitted(false)}>
              Submit More Feedback
            </button>
          </div>
        ) : (
          <form className="feedback-form" onSubmit={handleSubmit}>
            <h2>Give Your Feedback</h2>

            <p className="feedback-description">
              Your feedback helps us improve our complaint management system.
            </p>

            <label>Feedback Category</label>

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option>Complaint Resolution</option>
              <option>Staff Behaviour</option>
              <option>Response Time</option>
              <option>Overall Experience</option>
            </select>

            <label>Rate Your Experience</label>

            <div className="rating-stars">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  type="button"
                  key={star}
                  className={rating >= star ? "star selected" : "star"}
                  onClick={() => setRating(star)}
                  aria-label={`Rate ${star} out of 5`}
                >
                  ★
                </button>
              ))}
            </div>

            <p className="rating-text">
              {rating === 0 ? "Select your rating" : `${rating} out of 5 stars`}
            </p>

            <label>Your Comments</label>

            <textarea
              rows="5"
              placeholder="Write your feedback here..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
            />

            <button
              type="submit"
              className="feedback-submit"
              disabled={loading}
            >
              {loading ? "Submitting..." : "Submit Feedback"}
            </button>
          </form>
        )}
      </div>

      <p className="feedback-note">
        Your feedback is securely stored in the database.
      </p>
    </div>
  );
}

export default Feedback;
