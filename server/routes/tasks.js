const express = require("express");
const Task = require("../models/Task");

const router = express.Router();

// Create task
router.post("/", async (req, res) => {
  try {
    console.log("Create task payload:", req.body);
    const task = new Task(req.body);
    await task.save();
    res.json(task);
  } catch (err) {
    res.status(500).json({ message: "Task creation failed" });
  }
});

// Get tasks for user
router.get("/:userId", async (req, res) => {
  const tasks = await Task.find({ userId: req.params.userId }).sort({
    createdAt: -1,
  });
  res.json(tasks);
});

// Delete task
router.delete("/:id", async (req, res) => {
  try {
    await Task.findByIdAndDelete(req.params.id);
    res.json({ message: "Task deleted" });
  } catch (err) {
    res.status(500).json({ message: "Delete failed" });
  }
});

module.exports = router;
