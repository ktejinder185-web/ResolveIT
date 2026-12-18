
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "./Dashboard.css";

function Dashboard() {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user") || "null");
    setUser(storedUser);

    const fetchComplaints = async () => {
      if (!storedUser?.id) {
        setLoading(false);
        return;
      }

      try {
        const response = await axios.get(
          `http://localhost:5000/api/complaints/student/${storedUser.id}`
        );

        setComplaints(response.data);
      } catch (error) {
        console.error("Error fetching complaints:", error);
      } finally {
        setLoading(false);
        setTimeout(() => setAnimated(true), 200);
      }
    };

    fetchComplaints();
  }, []);

  const pending = complaints.filter(
    (item) => item.status === "Pending"
  ).length;

  const progress = complaints.filter(
    (item) => item.status === "In Progress"
  ).length;

  const resolved = complaints.filter(
    (item) => item.status === "Resolved"
  ).length;

  const stats = [
    {
      title: "Total Complaints",
      value: complaints.length,
      icon: "▤",
      color: "blue",
      note: "All complaints submitted"
    },
    {
      title: "Pending",
      value: pending,
      icon: "◷",
      color: "orange",
      note: "Awaiting action"
    },
    {
      title: "In Progress",
      value: progress,
      icon: "↗",
      color: "purple",
      note: "Currently being handled"
    },
    {
      title: "Resolved",
      value: resolved,
      icon: "✓",
      color: "green",
      note: "Successfully resolved"
    }
  ];

  const formatDate = (date) =>
    new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric"
    });

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  };

  return (
    <div className="dashboard">
      <div className="dashboard-background">
        <div className="floating-orb orb-one"></div>
        <div className="floating-orb orb-two"></div>
        <div className="floating-orb orb-three"></div>
        <div className="background-grid"></div>
      </div>

      <aside className="sidebar">
        <Link to="/dashboard" className="dashboard-logo">
          Resolve<span>IT</span>
        </Link>

        <p className="sidebar-label">WORKSPACE</p>

        <Link to="/dashboard" className="sidebar-link active">
          <span>▦</span> Dashboard
        </Link>

        <Link to="/submit-complaint" className="sidebar-link">
          <span>＋</span> Submit Complaint
        </Link>

        <Link to="/my-complaints" className="sidebar-link">
          <span>▤</span> My Complaints
        </Link>

        <Link to="/profile" className="sidebar-link">
          <span>◉</span> My Profile
        </Link>

        <Link to="/feedback" className="sidebar-link">
          <span>★</span> Feedback
        </Link>

        <div className="sidebar-bottom">
          <Link to="/login" onClick={logout}>
            <span>↪</span> Logout
          </Link>
        </div>
      </aside>

      <main className="dashboard-main">
        <header className="dashboard-header">
          <div>
            <span className="dashboard-eyebrow">STUDENT WORKSPACE</span>
            <h1>Dashboard</h1>
            <p>Track your complaints and campus requests in one place.</p>
          </div>

          <div className="student-profile">
            <div className="profile-avatar">
              {(user?.name || "S").charAt(0).toUpperCase()}
            </div>
            <div>
              <strong>{user?.name || "Student"}</strong>
              <p>Student Account</p>
            </div>
          </div>
        </header>

        <section className="welcome-banner">
          <div className="welcome-content">
            <span className="banner-label">WELCOME TO RESOLVEIT</span>
            <h2>Hello, {user?.name?.split(" ")[0] || "Student"}!</h2>
            <p>
              Have an issue on campus? Report it, track its progress
              and help make your college a better place.
            </p>

            <Link to="/submit-complaint" className="banner-button">
              <span>＋</span> Submit a Complaint
            </Link>
          </div>

          <div className="banner-art">
            <div className="art-circle art-circle-one"></div>
            <div className="art-circle art-circle-two"></div>
            <div className="art-document">
              <div className="document-top">R</div>
              <div className="document-line"></div>
              <div className="document-line short"></div>
              <div className="document-check">✓</div>
            </div>
            <span className="art-floating art-star">✦</span>
            <span className="art-floating art-check">✓</span>
          </div>
        </section>

        <section className="stats-section">
          <div className="section-heading">
            <div>
              <h2>Your Overview</h2>
              <p>A quick look at your complaint activity.</p>
            </div>
            <span className="live-badge">
              <i></i> Live data
            </span>
          </div>

          <div className="stats-grid">
            {stats.map((item, index) => (
              <div
                className={`stat-card ${animated ? "stat-visible" : ""}`}
                key={item.title}
                style={{ "--card-delay": `${index * 100}ms` }}
              >
                <div className="stat-card-top">
                  <div className={`stat-icon ${item.color}`}>
                    {item.icon}
                  </div>
                  <span className="stat-decoration">✦</span>
                </div>

                <p>{item.title}</p>
                <h2>
                  {loading
                    ? "—"
                    : animated
                    ? item.value.toString().padStart(2, "0")
                    : "00"}
                </h2>
                <span className="stat-note">{item.note}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="complaints-section">
          <div className="section-heading">
            <div>
              <h2>Recent Complaints</h2>
              <p>Stay updated on your latest submitted complaints.</p>
            </div>

            <Link to="/my-complaints" className="view-all-link">
              View All <span>→</span>
            </Link>
          </div>

          <div className="complaint-table">
            <div className="table-row table-head">
              <span>COMPLAINT ID</span>
              <span>CATEGORY</span>
              <span>DATE</span>
              <span>STATUS</span>
            </div>

            {loading ? (
              <div className="dashboard-empty">
                Loading your complaints...
              </div>
            ) : complaints.length === 0 ? (
              <div className="dashboard-empty">
                <div className="empty-icon">▤</div>
                <strong>No complaints yet</strong>
                <p>Your submitted complaints will appear here.</p>
                <Link to="/submit-complaint">Submit your first complaint →</Link>
              </div>
            ) : (
              complaints.slice(0, 5).map((item) => (
                <div className="table-row" key={item._id}>
                  <span className="table-id">
                    #{item._id.slice(-6).toUpperCase()}
                  </span>
                  <span>{item.category}</span>
                  <span>{formatDate(item.createdAt)}</span>
                  <span
                    className={`status ${item.status
                      .toLowerCase()
                      .replace(" ", "-")}`}
                  >
                    <i></i>
                    {item.status}
                  </span>
                </div>
              ))
            )}
          </div>
        </section>

        <footer className="dashboard-footer">
          <span>© 2026 ResolveIT. All rights reserved.</span>
          <span>Making campus life better, together.</span>
        </footer>
      </main>
    </div>
  );
}

export default Dashboard;
