const task = require("../Model/taskModel");

// Get all tasks
const getAlltask = async (req, res, next) => {
  try {
    const Task = await task.find();
    if (!Task || Task.length === 0) {
      return res.status(404).json({ message: "No tasks found" });
    }
    return res.status(200).json({ Task });
  } catch (err) {
    console.log(err);
    return res.status(500).json({ message: "Server Error" });
  }
};

// Add a task
const addtask = async (req, res, next) => {
  const { taskName, dueDate, isCompleted, taskType, expectedCompletionDate } = req.body;
  console.log("Incoming Task Data:", req.body);

  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0); // Ensure time is 00:00:00
    const userDueDate = new Date(dueDate);
    userDueDate.setHours(0, 0, 0, 0);

    if (userDueDate < today) {
      return res.status(400).json({ message: "Cannot add tasks for past dates" });
    }

    const Task = new task({ taskName, dueDate, isCompleted, taskType, expectedCompletionDate });
    await Task.save();
    return res.status(200).json({ Task });
  } catch (err) {
    console.error("Error while saving task:", err);
    return res.status(500).send({ message: "Unable to add task" });
  }
};


// Get task by ID
const getById = async (req, res, next) => {
  const id = req.params.id;
  try {
    const Task = await task.findById(id);
    if (!Task) {
      return res.status(404).send({ message: "Task Not Found" });
    }
    return res.status(200).json({ Task });
  } catch (err) {
    console.log(err);
    return res.status(500).json({ message: "Server Error" });
  }
};

// Update task
const updatetask = async (req, res, next) => {
  const id = req.params.id;
  const { taskName, dueDate, isCompleted, taskType, expectedCompletionDate } = req.body;
  try {
    const Task = await task.findByIdAndUpdate(
      id,
      { taskName, dueDate, isCompleted, taskType, expectedCompletionDate },
      { new: true }
    );
    if (!Task) {
      return res.status(404).send({ message: "Unable to update task" });
    }
    return res.status(200).json({ Task });
  } catch (err) {
    console.log(err);
    return res.status(500).json({ message: "Server Error" });
  }
};

// Delete task
const deletetask = async (req, res, next) => {
  const id = req.params.id;
  try {
    const Task = await task.findByIdAndDelete(id);
    if (!Task) {
      return res.status(404).send({ message: "Unable to delete task" });
    }
    return res.status(200).json({ Task });
  } catch (err) {
    console.log(err);
    return res.status(500).json({ message: "Server Error" });
  }
};

// Get tasks by date
const getTasksByDate = async (req, res, next) => {
  const { date } = req.params;

  try {
    // Create a range for the entire day
    const start = new Date(date);
    start.setHours(0, 0, 0, 0);
    const end = new Date(date);
    end.setHours(23, 59, 59, 999);

    const tasks = await task.find({
      dueDate: { $gte: start, $lte: end }
    });

    if (!tasks || tasks.length === 0) {
      return res.status(404).json({ message: "No tasks found for this date" });
    }

    return res.status(200).json({ tasks });
  } catch (err) {
    console.error("Error fetching tasks by date:", err);
    return res.status(500).json({ message: "Server error" });
  }
};


exports.getAlltask = getAlltask;
exports.addtask = addtask;
exports.getById = getById;
exports.updatetask = updatetask;
exports.deletetask = deletetask;
exports.getTasksByDate = getTasksByDate;
