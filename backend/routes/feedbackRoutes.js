
const express = require("express");
const Feedback = require("../models/Feedback");

const router = express.Router();

// SUBMIT FEEDBACK
router.post("/", async (req, res) => {
  try {
    const { student, category, rating, comment } = req.body;

    if (!student || !category || !rating || !comment?.trim()) {
      return res.status(400).json({
        message: "Please provide all feedback details"
      });
    }

    const feedback = await Feedback.create({
      student,
      category,
      rating,
      comment: comment.trim()
    });

    res.status(201).json({
      message: "Feedback submitted successfully",
      feedback
    });

  } catch (error) {
    res.status(500).json({
      message: "Error submitting feedback",
      error: error.message
    });
  }
});

// GET ALL FEEDBACK
router.get("/", async (req, res) => {
  try {
    const feedbacks = await Feedback.find()
      .populate("student", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json(feedbacks);

  } catch (error) {
    res.status(500).json({
      message: "Error fetching feedback",
      error: error.message
    });
  }
});

module.exports = router;
