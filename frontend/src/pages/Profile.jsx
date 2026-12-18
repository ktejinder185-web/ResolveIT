
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import "./Profile.css";

function Profile() {
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProfile();
  }, []);

  async function fetchProfile() {
    try {
      const savedUser = JSON.parse(localStorage.getItem("user") || "null");

      if (!savedUser || !savedUser.id) {
        alert("Please login again to view your profile.");
        setLoading(false);
        return;
      }

      const response = await axios.get(
        `http://localhost:5000/api/auth/profile/${savedUser.id}`
      );

      setStudent(response.data);
    } catch (error) {
      console.error("Profile error:", error);
      alert(error.response?.data?.message || "Unable to load profile.");
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return <div className="profile-page">Loading profile...</div>;
  }

  if (!student) {
    return (
      <div className="profile-page">
        <p>Profile not available. Please login again.</p>
        <Link to="/login">Go to Login</Link>
      </div>
    );
  }

  return (
    <div className="profile-page">
      <header className="profile-header">
        <Link to="/dashboard" className="profile-logo">
          Resolve<span>IT</span>
        </Link>

        <Link to="/dashboard" className="profile-back">
          ← Dashboard
        </Link>
      </header>

      <main className="profile-container">
        <div className="profile-heading">
          <p>STUDENT PORTAL / ACCOUNT</p>
          <h1>My Profile</h1>
          <span>View your personal and academic information.</span>
        </div>

        <section className="profile-card">
          <div className="profile-banner">
            <div className="profile-avatar">
              {(student.name || "S").charAt(0).toUpperCase()}
            </div>

            <div>
              <h2>{student.name}</h2>
              <p>{student.department || "Department not provided"}</p>
            </div>
          </div>

          <div className="profile-details">
            <h3>Personal Information</h3>

            <div className="profile-grid">
              <div className="profile-field">
                <label>Full Name</label>
                <p>{student.name || "Not provided"}</p>
              </div>

              <div className="profile-field">
                <label>Email Address</label>
                <p>{student.email || "Not provided"}</p>
              </div>

              <div className="profile-field">
                <label>Roll Number</label>
                <p>{student.studentId || "Not provided"}</p>
              </div>

              <div className="profile-field">
                <label>Phone Number</label>
                <p>Not provided</p>
              </div>

              <div className="profile-field">
                <label>Department</label>
                <p>{student.department || "Not provided"}</p>
              </div>

              <div className="profile-field">
                <label>Academic Year</label>
                <p>Not provided</p>
              </div>

              <div className="profile-field">
                <label>College</label>
                <p>Not provided</p>
              </div>
            </div>

            <p className="profile-note">
              Profile information is fetched from your registered account.
            </p>

            <Link to="/dashboard" className="profile-dashboard-btn">
              Back to Dashboard
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Profile;
