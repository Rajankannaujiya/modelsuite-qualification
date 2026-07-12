const Task = require("../models/Task");

// @desc  Get all available (Open) tasks
// @route GET /api/talent/tasks/available
// @access Talent
const getAvailableTasks = async (req, res) => {
  try {
    // (loose schema allows this inconsistent state from seed data)
    const tasks = await Task.find({ status: "Open" })
      .populate("createdBy", "name")
      .sort({ createdAt: -1 });

    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc  Get tasks assigned to the logged-in talent
// @route GET /api/talent/tasks/:id
// @access Talent
const getMyTasks = async (req, res) => {
  try {
    const tasks = await Task.find({
      assignedTo: req.params.id,
    })
      .populate("createdBy", "name")
      .populate("assignedTo", "name email")
      .sort({ updatedAt: -1 });

    return res.status(200).json(tasks);
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: error.message,
    });
  }
};

// @desc  Claim an open task
// @route PUT /api/talent/tasks/:id/claim
// @access Talent
const claimTask = async (req, res) => {
  try {

    // Two talents can both pass the status === 'Open' check before either saves,
    // then both write Claimed. Proper fix: findOneAndUpdate({ _id, status: 'Open' })
    const task = await Task.findOneAndUpdate(
      {
        _id: req.params.id,
        status: "Open",
      },
      {
        status: "Claimed",
        assignedTo: req.user._id,
      },
      {
        new: true, // Return the updated document
      },
    );

    if (!task) {
      return res.status(400).json({
        message: "Task is no longer available or does not exist",
      });
    }

    res.json(task);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getAvailableTasks, getMyTasks, claimTask };
