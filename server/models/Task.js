const mongoose = require("mongoose");

const TaskSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String },
    userId: { type: String, required: true },
  },
  { timestamps: true }, // 👈 IMPORTANT
);

module.exports = mongoose.model("Task", TaskSchema);
