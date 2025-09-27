const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// Sample task list
let tasks = [
  { id: 1, task: "Learn Express", done: false },
  { id: 2, task: "Build Task Tracker", done: false }
];

// GET /tasks - return all tasks
app.get("/tasks", (req, res) => {
  res.json(tasks);
});

// POST /tasks - add new task
app.post("/tasks", (req, res) => {
  const { task } = req.body;
  if (!task) {
    return res.status(400).json({ error: "Task cannot be empty" });
  }
  const newTask = { id: tasks.length + 1, task, done: false };
  tasks.push(newTask);
  res.json(newTask);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
