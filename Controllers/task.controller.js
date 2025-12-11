const Task = require("../models/task.model");
async function getAllTasks(req, res) {
  try {
    const tasks = await Task.find();
    res.status(200).json({ success: true, data: tasks });
  } catch (error) {
    console.log("Error in getAllTasks Controller", error.message);
    res.status(500).json({ error: "Internal Server Error" });
  }
}

async function createTask(req, res) {
  try {
    const { name, completed } = req.body;
    const newTask = new Task({
      name,
      completed: completed ?? false,
    });
    const savedTask = await newTask.save();
    res.status(201).json(savedTask);
  } catch (error) {
    console.log("Error in createTask Controller", error.message);
    res.status(500).json({ error: "Internal Server Error" });
  }
}
async function getTask(req, res) {
  try {
    const { id } = req.params;
    const task = await Task.findById(id);
    if (task) {
      return res.status(200).json(task);
    } else {
      return res.status(404).json({ message: "Task not found" });
    }
  } catch (error) {
    console.log("Error in createTask Controller", error.message);
    res.status(500).json({ error: "Internal Server Error" });
  }
}
async function updateTask(req, res) {
  try {
    const { id } = req.params;
    const { name, completed } = req.body;
    const task = await Task.findById(id);
    if (task) {
      const taskUpdate = await Task.findByIdAndUpdate(
        id,
        { name, completed },
        { new: true }
      );
      return res.status(200).json(taskUpdate);
    }
  } catch (error) {
    console.log("Error in updateTask Controller", error.message);
    res.status(500).json({ error: "Internal Server Error" });
  }
}
async function deleteTask(req, res) {
  try {
    const { id: taskID } = req.params;
    const task = await Task.findById(id);

    if (task) {
      await Task.findByIdAndDelete(id);
      return res.status(200).json({ message: "Task deleted successfully" });
    } else {
      return res
        .status(404)
        .json({ message: `Task with id : ${taskID} not found` });
    }
  } catch (error) {
    console.log("Error in createTask Controller", error.message);
    res.status(500).json({ error: "Internal Server Error" });
  }
}

module.exports = {
  getAllTasks,
  createTask,
  getTask,
  updateTask,
  deleteTask,
};
