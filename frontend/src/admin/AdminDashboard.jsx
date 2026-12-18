
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "./AdminDashboard.css";

function AdminDashboard() {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchComplaints = async () => {
      try {
        const response = await axios.get("http://localhost:5000/api/complaints");
        setComplaints(response.data);
      } catch (error) {
        console.error("Error fetching complaints:", error);
        alert("Unable to load complaints.");
      } finally {
        setLoading(false);
      }
    };

    fetchComplaints();
  }, []);

  const pending = complaints.filter(c => c.status === "Pending").length;
  const progress = complaints.filter(c => c.status === "In Progress").length;
  const resolved = complaints.filter(c => c.status === "Resolved").length;
  const rejected = complaints.filter(c => c.status === "Rejected").length;

  const stats = [
    { title: "Total Complaints", value: complaints.length, icon: "▤", color: "blue", note: "All submitted complaints" },
    { title: "Pending", value: pending, icon: "◷", color: "orange", note: "Waiting for action" },
    { title: "In Progress", value: progress, icon: "↗", color: "purple", note: "Currently being handled" },
    { title: "Resolved", value: resolved, icon: "✓", color: "green", note: "Successfully completed" }
  ];

  const formatDate = (date) =>
    new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric"
    });

  const getPercentage = (value) =>
    complaints.length ? Math.round((value / complaints.length) * 100) : 0;

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <Link to="/admin/dashboard" className="admin-brand">
          <span className="brand-icon">R</span>
          <span>Resolve<span className="brand-highlight">IT</span></span>
        </Link>

        <div className="sidebar-section-label">WORKSPACE</div>

        <nav className="admin-navigation">
          <Link to="/admin/dashboard" className="admin-nav active">
            <span className="nav-icon">▦</span> Dashboard
          </Link>
          <Link to="/admin/complaints" className="admin-nav">
            <span className="nav-icon">▤</span> Manage Complaints
          </Link>
          <Link to="/admin/assign" className="admin-nav">
            <span className="nav-icon">♧</span> Assign Complaints
          </Link>
          <Link to="/admin/students" className="admin-nav">
            <span className="nav-icon">♙</span> Manage Students
          </Link>
          <Link to="/admin/staff" className="admin-nav">
            <span className="nav-icon">♧</span> Manage Staff
          </Link>
          <Link to="/admin/feedback" className="admin-nav feedback-nav">
            <span className="nav-icon">★</span> Manage Feedback
          </Link>
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-help">
            <div className="help-icon">?</div>
            <strong>Need assistance?</strong>
            <p>Manage your workspace with ResolveIT.</p>
          </div>
          <Link to="/login" className="admin-logout">
            <span>↪</span> Logout
          </Link>
        </div>
      </aside>

      <main className="admin-main">
        <header className="admin-topbar">
          <div>
            <div className="topbar-breadcrumb">Workspace / Overview</div>
            <h2>Admin Dashboard</h2>
          </div>
          <div className="topbar-profile">
            <div className="profile-avatar">A</div>
            <div>
              <strong>Administrator</strong>
              <span>System Manager</span>
            </div>
          </div>
        </header>

        <div className="admin-content">
          <section className="admin-welcome">
            <div className="welcome-content">
              <span className="welcome-tag">ADMINISTRATOR PANEL</span>
              <h1>Welcome back, Admin! 👋</h1>
              <p>Here's what's happening with your college complaint management system today.</p>
              <Link to="/admin/complaints" className="welcome-button">
                Explore Complaints <span>→</span>
              </Link>
            </div>
            <div className="welcome-decoration">
              <div className="decoration-circle circle-one"></div>
              <div className="decoration-circle circle-two"></div>
              <div className="welcome-illustration">▤</div>
              <div className="floating-icon floating-one">✓</div>
              <div className="floating-icon floating-two">★</div>
            </div>
          </section>

          <section className="admin-section">
            <div className="section-heading">
              <div>
                <h2>Overview</h2>
                <p>Monitor your complaint activity at a glance.</p>
              </div>
              <span className="live-indicator"><span></span> Live data</span>
            </div>

            <div className="admin-stats">
              {stats.map(item => (
                <div className="admin-stat-card" key={item.title}>
                  <div className="stat-card-top">
                    <div className={`admin-stat-icon ${item.color}`}>{item.icon}</div>
                    <span className="stat-more">•••</span>
                  </div>
                  <p>{item.title}</p>
                  <h2>{loading ? "—" : item.value}</h2>
                  <span className="stat-note">{item.note}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="admin-lower-grid">
            <div className="admin-panel status-panel">
              <div className="panel-heading">
                <div>
                  <h2>Complaint Status</h2>
                  <p>Distribution of all complaints</p>
                </div>
                <span className="panel-icon">◉</span>
              </div>

              {loading ? (
                <p className="admin-loading">Loading statistics...</p>
              ) : (
                <div className="status-list">
                  {[
                    { label: "Pending", value: pending, dot: "pending-dot", fill: "pending-fill" },
                    { label: "In Progress", value: progress, dot: "progress-dot", fill: "progress-fill" },
                    { label: "Resolved", value: resolved, dot: "resolved-dot", fill: "resolved-fill" },
                    { label: "Rejected", value: rejected, dot: "rejected-dot", fill: "rejected-fill" }
                  ].map(item => (
                    <div className="status-item" key={item.label}>
                      <div className="status-label">
                        <span><i className={`status-dot ${item.dot}`}></i> {item.label}</span>
                        <strong>{item.value}</strong>
                      </div>
                      <div className="status-track">
                        <div className={`status-fill ${item.fill}`} style={{ width: `${getPercentage(item.value)}%` }}></div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="admin-panel quick-panel">
              <div className="panel-heading">
                <div>
                  <h2>Quick Actions</h2>
                  <p>Manage your workspace</p>
                </div>
                <span className="panel-icon">✦</span>
              </div>

              <div className="quick-actions">
                <Link to="/admin/complaints" className="quick-action">
                  <span className="quick-action-icon quick-blue">▤</span>
                  <span><strong>View Complaints</strong><small>Review student requests</small></span>
                  <b>→</b>
                </Link>

                <Link to="/admin/assign" className="quick-action">
                  <span className="quick-action-icon quick-purple">♧</span>
                  <span><strong>Assign Staff</strong><small>Allocate complaints</small></span>
                  <b>→</b>
                </Link>

                <Link to="/admin/students" className="quick-action">
                  <span className="quick-action-icon quick-green">♙</span>
                  <span><strong>Manage Students</strong><small>View registered students</small></span>
                  <b>→</b>
                </Link>

                <Link to="/admin/feedback" className="quick-action feedback-quick-action">
                  <span className="quick-action-icon feedback-action-icon">★</span>
                  <span>
                    <strong>Manage Feedback</strong>
                    <small>Read student reviews</small>
                  </span>
                  <b>→</b>
                </Link>
              </div>
            </div>
          </section>

          <section className="admin-panel recent-panel">
            <div className="panel-heading recent-heading">
              <div>
                <h2>Recent Complaints</h2>
                <p>Latest complaints submitted by students</p>
              </div>
              <Link to="/admin/complaints" className="view-all-link">View all complaints →</Link>
            </div>

            <div className="admin-table-scroll">
              {loading ? (
                <p className="admin-loading">Loading complaints...</p>
              ) : complaints.length === 0 ? (
                <div className="admin-empty">
                  <span>▤</span>
                  <strong>No complaints yet</strong>
                  <p>New student complaints will appear here.</p>
                </div>
              ) : (
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>COMPLAINT ID</th>
                      <th>STUDENT</th>
                      <th>CATEGORY</th>
                      <th>DATE</th>
                      <th>STATUS</th>
                    </tr>
                  </thead>
                  <tbody>
                    {complaints.slice(0, 5).map(item => (
                      <tr key={item._id}>
                        <td className="complaint-id">#{item._id.slice(-6).toUpperCase()}</td>
                        <td>
                          <div className="student-cell">
                            <span className="student-mini-avatar">
                              {(item.student?.name || "U").charAt(0).toUpperCase()}
                            </span>
                            {item.student?.name || "Unknown"}
                          </div>
                        </td>
                        <td>{item.category}</td>
                        <td>{formatDate(item.createdAt)}</td>
                        <td>
                          <span className={`admin-status ${item.status.toLowerCase().replace(" ", "-")}`}>
                            <i></i>{item.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </section>

          <footer className="admin-footer">
            <span>© 2026 ResolveIT. All rights reserved.</span>
            <span>Built for a better campus experience ✦</span>
          </footer>
        </div>
      </main>
    </div>
  );
}

export default AdminDashboard;
