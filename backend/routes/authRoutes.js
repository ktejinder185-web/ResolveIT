
const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const User = require("../models/User");

const router = express.Router();

// REGISTER
router.post("/register", async (req, res) => {
  try {
    const { name, email, password, studentId, department } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: "Please fill all required fields" });
    }

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({ message: "Email already registered" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await User.create({
      name,
      email,
      password: hashedPassword,
      studentId,
      department,
      role: "student"
    });

    res.status(201).json({
      message: "Registration successful",
      user: {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// LOGIN
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({
      message: "Login successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET STUDENT PROFILE
router.get("/profile/:id", async (req, res) => {
  try {
    const student = await User.findOne({
      _id: req.params.id,
      role: "student"
    }).select("name email studentId department");

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    res.status(200).json(student);
  } catch (error) {
    res.status(500).json({
      message: "Error fetching profile",
      error: error.message
    });
  }
});

// GET ALL STUDENTS
router.get("/students", async (req, res) => {
  try {
    const students = await User.find({ role: "student" })
      .select("name email studentId department createdAt");

    res.status(200).json(students);
  } catch (error) {
    res.status(500).json({
      message: "Error fetching students",
      error: error.message
    });
  }
});

// DELETE STUDENT
router.delete("/students/:id", async (req, res) => {
  try {
    const student = await User.findOneAndDelete({
      _id: req.params.id,
      role: "student"
    });

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    res.status(200).json({ message: "Student removed successfully" });
  } catch (error) {
    res.status(500).json({
      message: "Error removing student",
      error: error.message
    });
  }
});

// GET ALL STAFF
router.get("/staff", async (req, res) => {
  try {
    const staffMembers = await User.find({ role: "staff" })
      .select("name email department jobRole");

    res.status(200).json(staffMembers);
  } catch (error) {
    res.status(500).json({
      message: "Error fetching staff",
      error: error.message
    });
  }
});

// ADD NEW STAFF
router.post("/staff", async (req, res) => {
  try {
    const { name, email, department, role } = req.body;

    if (!name || !email || !department || !role) {
      return res.status(400).json({ message: "Please fill all staff details" });
    }

    const existingUser = await User.findOne({
      email: email.toLowerCase()
    });

    if (existingUser) {
      return res.status(400).json({ message: "Email already registered" });
    }

    const temporaryPassword = crypto.randomBytes(6).toString("hex");
    const hashedPassword = await bcrypt.hash(temporaryPassword, 10);

    const staff = await User.create({
      name,
      email,
      password: hashedPassword,
      department,
      jobRole: role,
      role: "staff"
    });

    res.status(201).json({
      message: "Staff added successfully",
      staff: {
        id: staff._id,
        name: staff.name,
        email: staff.email,
        department: staff.department,
        role: staff.jobRole
      },
      temporaryPassword
    });
  } catch (error) {
    res.status(500).json({
      message: "Error adding staff",
      error: error.message
    });
  }
});

// DELETE STAFF
router.delete("/staff/:id", async (req, res) => {
  try {
    const staff = await User.findOneAndDelete({
      _id: req.params.id,
      role: "staff"
    });

    if (!staff) {
      return res.status(404).json({ message: "Staff member not found" });
    }

    res.status(200).json({ message: "Staff removed successfully" });
  } catch (error) {
    res.status(500).json({
      message: "Error removing staff",
      error: error.message
    });
  }
});

module.exports = router;
