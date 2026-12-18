
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import ManageStudents from "./admin/ManageStudents";
import AdminDashboard from "./admin/AdminDashboard";
import ManageComplaints from "./admin/ManageComplaints";
import ManageStaff from "./admin/ManageStaff";
import AssignComplaints from "./admin/AssignComplaints";
import ManageFeedback from "./admin/ManageFeedback";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import SubmitComplaint from "./pages/SubmitComplaint";
import MyComplaints from "./pages/MyComplaints";
import Profile from "./pages/Profile";
import Feedback from "./pages/Feedback";

import StaffDashboard from "./staff/StaffDashboard";
import MyAssignedComplaints from "./staff/MyAssignedComplaints";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/submit-complaint" element={<SubmitComplaint />} />
        <Route path="/my-complaints" element={<MyComplaints />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/feedback" element={<Feedback />} />

        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/complaints" element={<ManageComplaints />} />
        <Route path="/admin/students" element={<ManageStudents />} />
        <Route path="/admin/staff" element={<ManageStaff />} />
        <Route path="/admin/assign" element={<AssignComplaints />} />
        <Route path="/admin/feedback" element={<ManageFeedback />} />

        <Route path="/staff/dashboard" element={<StaffDashboard />} />
        <Route path="/staff/complaints" element={<MyAssignedComplaints />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
