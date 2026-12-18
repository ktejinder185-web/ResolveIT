
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";
import "./ManageStudents.css";

function ManageStudents() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All");
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    fetchStudents();
  }, []);

  async function fetchStudents() {
    try {
      const response = await axios.get(
        "http://localhost:5000/api/auth/students"
      );

      setStudents(response.data);
    } catch (error) {
      console.error("Error fetching students:", error);
      alert("Unable to load students. Please check backend server.");
    } finally {
      setLoading(false);
    }
  }

  async function removeStudent(id) {
    const confirmDelete = window.confirm(
      "Are you sure you want to remove this student?"
    );

    if (!confirmDelete) return;

    try {
      setDeletingId(id);

      await axios.delete(
        `http://localhost:5000/api/auth/students/${id}`
      );

      setStudents((previous) =>
        previous.filter((student) => student._id !== id)
      );

      alert("Student removed successfully!");
    } catch (error) {
      console.error("Error removing student:", error);
      alert(
        error.response?.data?.message || "Unable to remove student."
      );
    } finally {
      setDeletingId(null);
    }
  }

  const departments = [
    ...new Set(
      students
        .map((student) => student.department)
        .filter(Boolean)
    )
  ];

  const filteredStudents = students.filter((student) => {
    const matchesSearch =
      (student.name || "").toLowerCase().includes(search.toLowerCase()) ||
      (student.studentId || "").toLowerCase().includes(search.toLowerCase());

    const matchesDepartment =
      department === "All" || student.department === department;

    return matchesSearch && matchesDepartment;
  });

  return (
    <div className="students-page">
      <header className="students-header">
        <Link to="/admin/dashboard" className="students-logo">
          Resolve<span>IT</span>
        </Link>

        <Link to="/admin/dashboard" className="students-back">
          ← Admin Dashboard
        </Link>
      </header>

      <main className="students-container">
        <div className="students-heading">
          <div>
            <p className="students-eyebrow">
              ADMIN PORTAL / STUDENT MANAGEMENT
            </p>

            <h1>Manage Students</h1>

            <span className="students-description">
              View, search and manage all registered college students.
            </span>
          </div>

          <div className="students-total">
            <div className="students-total-icon">♙</div>

            <div>
              <span>Total Students</span>
              <strong>{students.length.toString().padStart(2, "0")}</strong>
            </div>
          </div>
        </div>

        <section className="students-overview">
          <div className="students-overview-card">
            <div className="students-overview-icon">♙</div>
            <div>
              <span>Registered Students</span>
              <h2>{students.length}</h2>
              <p>Total student accounts</p>
            </div>
          </div>

          <div className="students-overview-card">
            <div className="students-overview-icon department-icon">▤</div>
            <div>
              <span>Departments</span>
              <h2>{departments.length}</h2>
              <p>Departments represented</p>
            </div>
          </div>

          <div className="students-overview-card">
            <div className="students-overview-icon filtered-icon">⌕</div>
            <div>
              <span>Filtered Results</span>
              <h2>{filteredStudents.length}</h2>
              <p>Matching student records</p>
            </div>
          </div>
        </section>

        <section className="students-card">
          <div className="students-card-heading">
            <div>
              <span className="students-section-label">DIRECTORY</span>
              <h2>Student Directory</h2>
              <p>View student information and manage registered accounts.</p>
            </div>

            <div className="students-record-count">
              {filteredStudents.length} Records
            </div>
          </div>

          <div className="students-tools">
            <div className="students-search-box">
              <span className="students-search-icon">⌕</span>

              <input
                type="text"
                placeholder="Search by student name or roll number..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div className="students-filter-box">
              <span>Department:</span>

              <select
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
              >
                <option value="All">All Departments</option>

                {departments.map((dept) => (
                  <option key={dept} value={dept}>
                    {dept}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="students-table-scroll">
            <table>
              <thead>
                <tr>
                  <th>STUDENT</th>
                  <th>ROLL NUMBER</th>
                  <th>DEPARTMENT</th>
                  <th>ACADEMIC YEAR</th>
                  <th>EMAIL ADDRESS</th>
                  <th>ACTION</th>
                </tr>
              </thead>

              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan="6" className="students-empty">
                      <div className="students-loader"></div>
                      Loading students...
                    </td>
                  </tr>
                ) : filteredStudents.length > 0 ? (
                  filteredStudents.map((student) => (
                    <tr key={student._id}>
                      <td>
                        <div className="student-name">
                          <div className="student-avatar">
                            {(student.name || "S").charAt(0).toUpperCase()}
                          </div>

                          <strong>{student.name || "Unknown"}</strong>
                        </div>
                      </td>

                      <td>
                        <span className="student-id">
                          {student.studentId || "Not provided"}
                        </span>
                      </td>

                      <td>
                        <span className="student-department">
                          {student.department || "Not provided"}
                        </span>
                      </td>

                      <td>
                        <span className="student-academic">
                          Not provided
                        </span>
                      </td>

                      <td>
                        <span className="student-email">
                          {student.email}
                        </span>
                      </td>

                      <td>
                        <button
                          className="student-delete-btn"
                          disabled={deletingId === student._id}
                          onClick={() => removeStudent(student._id)}
                        >
                          {deletingId === student._id
                            ? "Removing..."
                            : "Remove"}
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="students-empty">
                      <div className="students-empty-icon">⌕</div>
                      <strong>No students found</strong>
                      <p>Try changing your search or department filter.</p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        <p className="students-note">
          <span>✓</span> Student records are fetched directly from your database.
        </p>
      </main>
    </div>
  );
}

export default ManageStudents;
