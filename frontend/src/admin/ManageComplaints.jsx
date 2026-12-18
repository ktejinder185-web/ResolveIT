
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";
import "./ManageComplaints.css";

function ManageComplaints() {
  const [complaints, setComplaints] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);

  useEffect(() => {
    fetchComplaints();
  }, []);

  const fetchComplaints = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/api/complaints"
      );
      setComplaints(response.data);
    } catch (error) {
      console.log("Error fetching complaints:", error);
      alert("Unable to load complaints.");
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id, newStatus) => {
    try {
      setUpdatingId(id);

      await axios.patch(
        `http://localhost:5000/api/complaints/${id}/status`,
        { status: newStatus }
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
      console.log("Status update error:", error);
      alert("Unable to update complaint status.");
    } finally {
      setUpdatingId(null);
    }
  };

  const formatDate = (date) =>
    new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric"
    });

  const filteredComplaints = complaints.filter((complaint) => {
    const studentName = complaint.student?.name || "Unknown";
    const complaintId = complaint._id || "";
    const complaintTitle = complaint.title || "";

    const matchesSearch =
      complaintId.toLowerCase().includes(search.toLowerCase()) ||
      studentName.toLowerCase().includes(search.toLowerCase()) ||
      complaintTitle.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" || complaint.status === filter;

    return matchesSearch && matchesFilter;
  });

  const pendingCount = complaints.filter(
    (c) => c.status === "Pending"
  ).length;

  const progressCount = complaints.filter(
    (c) => c.status === "In Progress"
  ).length;

  const resolvedCount = complaints.filter(
    (c) => c.status === "Resolved"
  ).length;

  const rejectedCount = complaints.filter(
    (c) => c.status === "Rejected"
  ).length;

  return (
    <div className="manage-complaints-page">
      <header className="manage-header">
        <Link to="/admin/dashboard" className="manage-logo">
          Resolve<span>IT</span>
        </Link>

        <Link to="/admin/dashboard" className="manage-back">
          <span>←</span> Admin Dashboard
        </Link>
      </header>

      <main className="manage-container">
        <div className="manage-heading">
          <div>
            <p className="manage-eyebrow">
              ADMIN PORTAL / COMPLAINT MANAGEMENT
            </p>

            <h1>Manage Complaints</h1>

            <span className="manage-description">
              Monitor, search and manage all student complaints from one place.
            </span>
          </div>

          <div className="manage-total">
            <div className="manage-total-icon">▤</div>
            <div>
              <span>Total Complaints</span>
              <strong>{complaints.length.toString().padStart(2, "0")}</strong>
            </div>
          </div>
        </div>

        <section className="manage-summary">
          <div className="summary-card pending-card">
            <div className="summary-top">
              <span>Pending</span>
              <div className="summary-icon">◷</div>
            </div>
            <h2>{pendingCount.toString().padStart(2, "0")}</h2>
            <p>Awaiting attention</p>
          </div>

          <div className="summary-card progress-card">
            <div className="summary-top">
              <span>In Progress</span>
              <div className="summary-icon">↻</div>
            </div>
            <h2>{progressCount.toString().padStart(2, "0")}</h2>
            <p>Currently being handled</p>
          </div>

          <div className="summary-card resolved-card">
            <div className="summary-top">
              <span>Resolved</span>
              <div className="summary-icon">✓</div>
            </div>
            <h2>{resolvedCount.toString().padStart(2, "0")}</h2>
            <p>Successfully completed</p>
          </div>

          <div className="summary-card rejected-card">
            <div className="summary-top">
              <span>Rejected</span>
              <div className="summary-icon">×</div>
            </div>
            <h2>{rejectedCount.toString().padStart(2, "0")}</h2>
            <p>Not approved</p>
          </div>
        </section>

        <section className="manage-table-card">
          <div className="manage-table-heading">
            <div>
              <span className="manage-section-label">RECORDS</span>
              <h2>All Complaints</h2>
              <p>Review complaint details and manage their status.</p>
            </div>

            <div className="manage-record-count">
              {filteredComplaints.length} Records
            </div>
          </div>

          <div className="manage-tools">
            <div className="manage-search-box">
              <span className="search-icon">⌕</span>
              <input
                type="text"
                placeholder="Search by ID, student or complaint..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div className="manage-filter-box">
              <span>Filter:</span>
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
              >
                <option value="All">All Status</option>
                <option value="Pending">Pending</option>
                <option value="In Progress">In Progress</option>
                <option value="Resolved">Resolved</option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>
          </div>

          <div className="manage-table-scroll">
            {loading ? (
              <div className="manage-loading">
                <div className="manage-loader"></div>
                <p>Loading complaints...</p>
              </div>
            ) : (
              <table>
                <thead>
                  <tr>
                    <th>COMPLAINT ID</th>
                    <th>STUDENT</th>
                    <th>COMPLAINT DETAILS</th>
                    <th>CATEGORY</th>
                    <th>DATE</th>
                    <th>PRIORITY</th>
                    <th>STATUS</th>
                    <th>UPDATE</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredComplaints.map((complaint) => (
                    <tr key={complaint._id}>
                      <td>
                        <span className="manage-id">
                          #{complaint._id.slice(-6).toUpperCase()}
                        </span>
                      </td>

                      <td>
                        <div className="manage-student">
                          <div className="student-avatar">
                            {(complaint.student?.name || "U")
                              .charAt(0)
                              .toUpperCase()}
                          </div>
                          <span>{complaint.student?.name || "Unknown"}</span>
                        </div>
                      </td>

                      <td>
                        <span className="manage-complaint-title">
                          {complaint.title}
                        </span>
                      </td>

                      <td>
                        <span className="manage-category">
                          {complaint.category}
                        </span>
                      </td>

                      <td className="manage-date">
                        {formatDate(complaint.createdAt)}
                      </td>

                      <td>
                        <span
                          className={`manage-priority ${(complaint.priority || "medium").toLowerCase()}`}
                        >
                          {complaint.priority || "Medium"}
                        </span>
                      </td>

                      <td>
                        <span
                          className={`manage-status ${(complaint.status || "pending").toLowerCase().replace(" ", "-")}`}
                        >
                          <span className="status-dot"></span>
                          {complaint.status}
                        </span>
                      </td>

                      <td>
                        <select
                          className="status-select"
                          value={complaint.status}
                          disabled={updatingId === complaint._id}
                          onChange={(e) =>
                            updateStatus(complaint._id, e.target.value)
                          }
                        >
                          <option value="Pending">Pending</option>
                          <option value="In Progress">In Progress</option>
                          <option value="Resolved">Resolved</option>
                          <option value="Rejected">Rejected</option>
                        </select>

                        {updatingId === complaint._id && (
                          <span className="status-saving">Saving...</span>
                        )}
                      </td>
                    </tr>
                  ))}

                  {filteredComplaints.length === 0 && (
                    <tr>
                      <td colSpan="8" className="manage-empty">
                        <div className="empty-icon">⌕</div>
                        <strong>No complaints found</strong>
                        <p>Try changing your search or filter.</p>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            )}
          </div>
        </section>

        <p className="manage-note">
          <span>✓</span> Complaint records and status are connected to your database.
        </p>
      </main>
    </div>
  );
}

export default ManageComplaints;
