const Task = require("../models/Task");

const validStatuses = ["Pending", "Completed"];

const buildTaskPayload = ({ title, description = "", status = "Pending" }) => ({
  title: typeof title === "string" ? title.trim() : "",
  description: typeof description === "string" ? description.trim() : "",
  status,
});

const validateTask = (payload) => {
  if (!payload.title) {
    return "Task title is required.";
  }

  if (payload.title.length < 3) {
    return "Task title must be at least 3 characters.";
  }

  if (payload.description.length > 500) {
    return "Description cannot exceed 500 characters.";
  }

  if (!validStatuses.includes(payload.status)) {
    return "Status must be Pending or Completed.";
  }

  return null;
};

const createTask = async (req, res) => {
  try {
    const payload = buildTaskPayload(req.body);
    const validationError = validateTask(payload);

    if (validationError) {
      return res.status(400).json({ message: validationError });
    }

    const task = await Task.create(payload);
    res.status(201).json(task);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getTasks = async (req, res) => {
  try {
    const { search = "", status } = req.query;
    const query = {};

    if (status && validStatuses.includes(status)) {
      query.status = status;
    }

    if (search.trim()) {
      query.$or = [
        { title: { $regex: search.trim(), $options: "i" } },
        { description: { $regex: search.trim(), $options: "i" } },
      ];
    }

    const tasks = await Task.find(query).sort({ createdAt: -1 });
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateTask = async (req, res) => {
  try {
    const currentTask = await Task.findById(req.params.id);

    if (!currentTask) {
      return res.status(404).json({ message: "Task not found." });
    }

    const payload = buildTaskPayload({
      title: req.body.title ?? currentTask.title,
      description: req.body.description ?? currentTask.description,
      status: req.body.status ?? currentTask.status,
    });
    const validationError = validateTask(payload);

    if (validationError) {
      return res.status(400).json({ message: validationError });
    }

    const task = await Task.findByIdAndUpdate(req.params.id, payload, {
      new: true,
      runValidators: true,
    });
    res.json(task);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteTask = async (req, res) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);

    if (!task) {
      return res.status(404).json({ message: "Task not found." });
    }

    res.json({ message: "Task deleted successfully." });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createTask,
  getTasks,
  updateTask,
  deleteTask,
};
