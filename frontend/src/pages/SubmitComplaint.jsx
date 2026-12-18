
import { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "./SubmitComplaint.css";

function SubmitComplaint() {
  const [formData, setFormData] = useState({
    title: "",
    category: "",
    priority: "Medium",
    location: "",
    description: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const user = JSON.parse(localStorage.getItem("user") || "null");
      const studentId = user?.id || user?._id;

      if (!studentId) {
        alert("Please login again. Student information not found.");
        return;
      }

      const response = await axios.post(
        "http://localhost:5000/api/complaints",
        {
          ...formData,
          student: studentId
        }
      );

      alert(response.data.message);

      setFormData({
        title: "",
        category: "",
        priority: "Medium",
        location: "",
        description: ""
      });

    } catch (error) {
      console.error(
        "Complaint submission error:",
        error.response?.data || error
      );

      alert(
        error.response?.data?.error ||
        error.response?.data?.message ||
        "Failed to submit complaint. Please try again."
      );
    }
  };

  return (
    <div className="complaint-page">
      <header className="complaint-header">
        <Link to="/dashboard" className="complaint-logo">
          Resolve<span>IT</span>
        </Link>

        <Link to="/dashboard" className="back-dashboard">
          ← Back to Dashboard
        </Link>
      </header>

      <main className="complaint-container">
        <div className="complaint-heading">
          <p>STUDENT PORTAL / NEW COMPLAINT</p>
          <h1>Submit a Complaint</h1>
          <span>
            Tell us about the issue you're facing. We'll work to resolve it.
          </span>
        </div>

        <div className="complaint-card">
          <div className="complaint-card-heading">
            <h2>Complaint Details</h2>
            <p>Fields marked with * are required.</p>
          </div>

          <form onSubmit={handleSubmit}>
            <label>Complaint Title *</label>
            <input
              type="text"
              name="title"
              placeholder="e.g. Water supply issue in hostel"
              value={formData.title}
              onChange={handleChange}
              required
            />

            <div className="complaint-form-grid">
              <div>
                <label>Complaint Category *</label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Category</option>
                  <option value="Hostel Issues">Hostel Issues</option>
                  <option value="Electricity">Electricity</option>
                  <option value="Water Supply">Water Supply</option>
                  <option value="Classroom Issues">Classroom Issues</option>
                  <option value="Washroom Cleanliness">Washroom Cleanliness</option>
                  <option value="Library">Library</option>
                  <option value="Internet/Wi-Fi">Internet / Wi-Fi</option>
                  <option value="Laboratory">Laboratory</option>
                  <option value="Canteen">Canteen</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label>Priority *</label>
                <select
                  name="priority"
                  value={formData.priority}
                  onChange={handleChange}
                  required
                >
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                </select>
              </div>
            </div>

            <label>Location *</label>
            <input
              type="text"
              name="location"
              placeholder="e.g. Hostel Block A, Room 204"
              value={formData.location}
              onChange={handleChange}
              required
            />

            <label>Complaint Description *</label>
            <textarea
              name="description"
              placeholder="Explain your issue in detail..."
              rows="6"
              value={formData.description}
              onChange={handleChange}
              required
            />

            <div className="complaint-form-actions">
              <Link to="/dashboard" className="cancel-button">
                Cancel
              </Link>

              <button
                type="submit"
                className="submit-complaint-button"
              >
                Submit Complaint →
              </button>
            </div>
          </form>
        </div>

        <p className="complaint-note">
          Your complaint will be reviewed by the college administration.
        </p>
      </main>
    </div>
  );
}

export default SubmitComplaint;
