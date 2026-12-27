const mongoose = require("mongoose")

const taskSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  description: { type: String, default: "" },
  category: {
    type: String,
    enum: ["assignment", "homework", "career", "personal", "remainder", "other"],
    default: "assignment"
  },
  createdat: { type: Date, default: Date.now },
  duedate: String,
  duetime: String,
  status: { type: String, enum: ["pending", "completed"], default: "pending" }
})

const tasksSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  tasks: { type: [taskSchema], default: [] }
})

module.exports = mongoose.model("Tasks", tasksSchema)
