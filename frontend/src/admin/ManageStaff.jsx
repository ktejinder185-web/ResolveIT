
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";
import "./ManageStaff.css";

function ManageStaff() {
  const [staff, setStaff] = useState([]);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  const [newStaff, setNewStaff] = useState({
    name: "",
    department: "",
    role: "",
    email: ""
  });

  useEffect(() => {
    fetchStaff();
  }, []);

  const fetchStaff = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/api/auth/staff"
      );
      setStaff(response.data);
    } catch (error) {
      console.log("Fetch staff error:", error);
      alert("Unable to load staff members.");
    } finally {
      setLoading(false);
    }
  };

  function handleChange(e) {
    setNewStaff({
      ...newStaff,
      [e.target.name]: e.target.value
    });
  }

  async function addStaff(e) {
    e.preventDefault();

    try {
      setSaving(true);

      const response = await axios.post(
        "http://localhost:5000/api/auth/staff",
        newStaff
      );

      alert(
        "Staff added successfully!\nTemporary Password: " +
        response.data.temporaryPassword
      );

      setNewStaff({
        name: "",
        department: "",
        role: "",
        email: ""
      });

      setShowForm(false);
      await fetchStaff();

    } catch (error) {
      console.log("Add staff error:", error);

      alert(
        error.response?.data?.message ||
        "Unable to add staff member."
      );
    } finally {
      setSaving(false);
    }
  }

  async function removeStaff(id) {
    if (!window.confirm("Are you sure you want to remove this staff member?")) {
      return;
    }

    try {
      setDeletingId(id);

      await axios.delete(
        `http://localhost:5000/api/auth/staff/${id}`
      );

      setStaff((previous) =>
        previous.filter((member) => member._id !== id)
      );

      alert("Staff removed successfully!");

    } catch (error) {
      console.log("Remove staff error:", error);

      alert(
        error.response?.data?.message ||
        "Unable to remove staff member."
      );
    } finally {
      setDeletingId(null);
    }
  }

  const filteredStaff = staff.filter((member) =>
    (member.name || "").toLowerCase().includes(search.toLowerCase()) ||
    (member.department || "").toLowerCase().includes(search.toLowerCase()) ||
    (member.jobRole || "").toLowerCase().includes(search.toLowerCase()) ||
    (member.email || "").toLowerCase().includes(search.toLowerCase())
  );

  const departments = [...new Set(
    staff.map((member) => member.department).filter(Boolean)
  )];

  return (
    <div className="staff-page">
      <header className="staff-header">
        <Link to="/admin/dashboard" className="staff-logo">
          Resolve<span>IT</span>
        </Link>

        <Link to="/admin/dashboard" className="staff-back">
          ← Admin Dashboard
        </Link>
      </header>

      <main className="staff-container">
        <div className="staff-heading">
          <div>
            <p className="staff-eyebrow">
              ADMIN PORTAL / STAFF MANAGEMENT
            </p>

            <h1>Manage Staff</h1>

            <span className="staff-description">
              Add, view and manage your college support staff.
            </span>
          </div>

          <button
            className="add-staff-btn"
            onClick={() => setShowForm(!showForm)}
          >
            {showForm ? "× Close Form" : "+ Add Staff"}
          </button>
        </div>

        <section className="staff-overview">
          <div className="staff-overview-card">
            <div className="staff-overview-icon">♙</div>
            <div>
              <span>Total Staff</span>
              <h2>{staff.length.toString().padStart(2, "0")}</h2>
              <p>Registered staff members</p>
            </div>
          </div>

          <div className="staff-overview-card">
            <div className="staff-overview-icon department-icon">▤</div>
            <div>
              <span>Departments</span>
              <h2>{departments.length.toString().padStart(2, "0")}</h2>
              <p>Departments represented</p>
            </div>
          </div>

          <div className="staff-overview-card">
            <div className="staff-overview-icon filtered-icon">⌕</div>
            <div>
              <span>Search Results</span>
              <h2>{filteredStaff.length.toString().padStart(2, "0")}</h2>
              <p>Matching staff records</p>
            </div>
          </div>
        </section>

        {showForm && (
          <form className="staff-form" onSubmit={addStaff}>
            <div className="staff-form-heading">
              <div>
                <span className="staff-section-label">NEW ACCOUNT</span>
                <h2>Add New Staff Member</h2>
                <p>Enter the details to register a support staff member.</p>
              </div>

              <div className="staff-form-icon">＋</div>
            </div>

            <div className="staff-form-grid">
              <div className="staff-field">
                <label>Full Name</label>
                <input
                  type="text"
                  name="name"
                  placeholder="Enter full name"
                  value={newStaff.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="staff-field">
                <label>Department</label>
                <select
                  name="department"
                  value={newStaff.department}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Department</option>
                  <option value="Maintenance">Maintenance</option>
                  <option value="Hostel">Hostel</option>
                  <option value="IT Department">IT Department</option>
                  <option value="Administration">Administration</option>
                  <option value="Housekeeping">Housekeeping</option>
                </select>
              </div>

              <div className="staff-field">
                <label>Job Role</label>
                <input
                  type="text"
                  name="role"
                  placeholder="Enter job role"
                  value={newStaff.role}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="staff-field">
                <label>Email Address</label>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter email address"
                  value={newStaff.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="staff-form-actions">
              <button
                type="submit"
                className="save-staff-btn"
                disabled={saving}
              >
                {saving ? "Saving..." : "Save Staff Member"}
              </button>

              <button
                type="button"
                className="cancel-staff-btn"
                onClick={() => setShowForm(false)}
              >
                Cancel
              </button>
            </div>
          </form>
        )}

        <section className="staff-card">
          <div className="staff-card-heading">
            <div>
              <span className="staff-section-label">DIRECTORY</span>
              <h2>Staff Members</h2>
              <p>View and manage registered college support staff.</p>
            </div>

            <div className="staff-record-count">
              {filteredStaff.length} Records
            </div>
          </div>

          <div className="staff-tools">
            <div className="staff-search-box">
              <span className="staff-search-icon">⌕</span>

              <input
                type="text"
                placeholder="Search by name, department, role or email..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          <div className="staff-table-scroll">
            {loading ? (
              <div className="staff-loading">
                <div className="staff-loader"></div>
                <p>Loading staff members...</p>
              </div>
            ) : (
              <table>
                <thead>
                  <tr>
                    <th>STAFF MEMBER</th>
                    <th>DEPARTMENT</th>
                    <th>JOB ROLE</th>
                    <th>EMAIL ADDRESS</th>
                    <th>ACTION</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredStaff.map((member) => (
                    <tr key={member._id}>
                      <td>
                        <div className="staff-name">
                          <div className="staff-avatar">
                            {(member.name || "S").charAt(0).toUpperCase()}
                          </div>

                          <strong>{member.name || "Unknown"}</strong>
                        </div>
                      </td>

                      <td>
                        <span className="staff-department">
                          {member.department || "Not provided"}
                        </span>
                      </td>

                      <td>
                        <span className="staff-role">
                          {member.jobRole || "Staff"}
                        </span>
                      </td>

                      <td>
                        <span className="staff-email">
                          {member.email}
                        </span>
                      </td>

                      <td>
                        <button
                          className="remove-staff-btn"
                          disabled={deletingId === member._id}
                          onClick={() => removeStaff(member._id)}
                        >
                          {deletingId === member._id
                            ? "Removing..."
                            : "Remove"}
                        </button>
                      </td>
                    </tr>
                  ))}

                  {filteredStaff.length === 0 && (
                    <tr>
                      <td colSpan="5" className="staff-empty">
                        <div className="staff-empty-icon">⌕</div>
                        <strong>No staff members found</strong>
                        <p>Try changing your search or add a new staff member.</p>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            )}
          </div>
        </section>

        <p className="staff-note">
          <span>✓</span> Staff records are connected directly to your database.
        </p>
      </main>
    </div>
  );
}

export default ManageStaff;
