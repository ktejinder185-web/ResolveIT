
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "./AssignComplaints.css";

function AssignComplaints() {
  const [complaints, setComplaints] = useState([]);
  const [staffMembers, setStaffMembers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [complaintResponse, staffResponse] = await Promise.all([
        axios.get("http://localhost:5000/api/complaints"),
        axios.get("http://localhost:5000/api/auth/staff")
      ]);

      setComplaints(complaintResponse.data);
      setStaffMembers(staffResponse.data);
    } catch (error) {
      console.log("Fetch error:", error);
      alert("Unable to load complaints or staff members.");
    } finally {
      setLoading(false);
    }
  };

  const handleAssign = async (complaintId, staffId) => {
    try {
      const response = await axios.patch(
        `http://localhost:5000/api/complaints/${complaintId}/assign`,
        { staffId }
      );

      setComplaints((previous) =>
        previous.map((complaint) =>
          complaint._id === complaintId
            ? response.data.complaint
            : complaint
        )
      );

      alert("Complaint assigned successfully!");
    } catch (error) {
      console.log("Assignment error:", error);
      alert(
        error.response?.data?.message ||
        "Unable to assign complaint."
      );
    }
  };

  const assignedCount = complaints.filter(
    (complaint) => complaint.assignedTo
  ).length;

  const pendingCount = complaints.length - assignedCount;

  return (
    <div className="assign-page">
      <div className="assign-header">
        <div>
          <h1>Assign Complaints</h1>
          <p>Assign student complaints to the appropriate staff members.</p>
        </div>

        <Link to="/admin/dashboard" className="assign-back">
          Back to Dashboard
        </Link>
      </div>

      <div className="assign-stats">
        <div className="assign-stat-card">
          <h3>{complaints.length}</h3>
          <p>Total Complaints</p>
        </div>

        <div className="assign-stat-card">
          <h3>{assignedCount}</h3>
          <p>Assigned</p>
        </div>

        <div className="assign-stat-card">
          <h3>{pendingCount}</h3>
          <p>Unassigned</p>
        </div>
      </div>

      <div className="assign-table-container">
        <h2>Complaint Assignment List</h2>

        <div className="assign-table-scroll">
          {loading ? (
            <p>Loading complaints...</p>
          ) : (
            <table className="assign-table">
              <thead>
                <tr>
                  <th>Complaint ID</th>
                  <th>Student</th>
                  <th>Complaint</th>
                  <th>Category</th>
                  <th>Priority</th>
                  <th>Status</th>
                  <th>Assign Staff</th>
                </tr>
              </thead>

              <tbody>
                {complaints.map((complaint) => (
                  <tr key={complaint._id}>
                    <td>#{complaint._id.slice(-6).toUpperCase()}</td>

                    <td>
                      {complaint.student?.name || "Unknown"}
                    </td>

                    <td>{complaint.title}</td>
                    <td>{complaint.category}</td>

                    <td>
                      <span className={`priority ${(complaint.priority || "Medium").toLowerCase()}`}>
                        {complaint.priority || "Medium"}
                      </span>
                    </td>

                    <td>{complaint.status}</td>

                    <td>
                      <select
                        value={complaint.assignedTo?._id || ""}
                        onChange={(e) =>
                          handleAssign(complaint._id, e.target.value)
                        }
                      >
                        <option value="">Unassigned</option>

                        {staffMembers.map((staff) => (
                          <option key={staff._id} value={staff._id}>
                            {staff.name}
                          </option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))}

                {complaints.length === 0 && (
                  <tr>
                    <td colSpan="7">
                      No complaints found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          )}
        </div>

        {!loading && staffMembers.length === 0 && (
          <p className="assign-note">
            No staff members found. Please add staff members first.
          </p>
        )}
      </div>
    </div>
  );
}

export default AssignComplaints;
