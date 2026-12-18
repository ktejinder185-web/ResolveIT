
const express = require("express");
const router = express.Router();

const Complaint = require("../models/Complaint");

// Submit Complaint
router.post("/", async (req, res) => {
  try {
    const {
      student,
      title,
      category,
      priority,
      location,
      description
    } = req.body;

    const complaint = new Complaint({
      student,
      title,
      category,
      priority,
      location,
      description
    });

    await complaint.save();

    res.status(201).json({
      message: "Complaint submitted successfully",
      complaint
    });

  } catch (error) {
    res.status(500).json({
      message: "Error submitting complaint",
      error: error.message
    });
  }
});

// Get All Complaints - Admin
router.get("/", async (req, res) => {
  try {
    const complaints = await Complaint.find()
      .populate("student", "name email")
      .populate("assignedTo", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json(complaints);

  } catch (error) {
    res.status(500).json({
      message: "Error fetching complaints",
      error: error.message
    });
  }
});

// Update Complaint Status - Admin
router.patch("/:id/status", async (req, res) => {
  try {
    const { status } = req.body;

    const allowedStatuses = [
      "Pending",
      "In Progress",
      "Resolved",
      "Rejected"
    ];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        message: "Invalid complaint status"
      });
    }

    const complaint = await Complaint.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );

    if (!complaint) {
      return res.status(404).json({
        message: "Complaint not found"
      });
    }

    res.status(200).json({
      message: "Complaint status updated successfully",
      complaint
    });

  } catch (error) {
    res.status(500).json({
      message: "Error updating complaint status",
      error: error.message
    });
  }
});

// Assign Complaint to Staff
router.patch("/:id/assign", async (req, res) => {
  try {
    const { staffId } = req.body;

    if (!staffId) {
      return res.status(400).json({
        message: "Staff ID is required"
      });
    }

    const complaint = await Complaint.findByIdAndUpdate(
      req.params.id,
      { assignedTo: staffId },
      { new: true, runValidators: true }
    )
      .populate("student", "name email")
      .populate("assignedTo", "name email");

    if (!complaint) {
      return res.status(404).json({
        message: "Complaint not found"
      });
    }

    res.status(200).json({
      message: "Complaint assigned successfully",
      complaint
    });

  } catch (error) {
    res.status(500).json({
      message: "Error assigning complaint",
      error: error.message
    });
  }
});

// Get Student Complaints
router.get("/student/:studentId", async (req, res) => {
  try {
    const complaints = await Complaint.find({
      student: req.params.studentId
    }).sort({ createdAt: -1 });

    res.status(200).json(complaints);

  } catch (error) {
    res.status(500).json({
      message: "Error fetching student complaints",
      error: error.message
    });
  }
});

// Get Staff Assigned Complaints
router.get("/staff/:staffId", async (req, res) => {
  try {
    const complaints = await Complaint.find({
      assignedTo: req.params.staffId
    })
      .populate("student", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json(complaints);

  } catch (error) {
    res.status(500).json({
      message: "Error fetching staff complaints",
      error: error.message
    });
  }
});

module.exports = router;
