const Habit = require("../models/Habit");

const createHabit = async (req, res) => {
  try {
    const { name, frequency } = req.body;

    const habit = await Habit.create({
      user: req.user._id,
      name,
      frequency,
    });

    res.status(201).json(habit);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const getHabits = async (req, res) => {
  try {
    const habits = await Habit.find({
      user: req.user._id,
    });

    res.json(habits);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
const completeHabit = async (req, res) => {
  try {
    const habit = await Habit.findById(req.params.id);

    if (!habit) {
      return res.status(404).json({
        message: "Habit not found",
      });
    }

    if (habit.user.toString() !== req.user._id.toString()) {
      return res.status(401).json({
        message: "Not authorized",
      });
    }

    habit.streak += 1;
    habit.completed = true;
    habit.lastCompleted = new Date();

    await habit.save();

    res.json(habit);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
console.log({
  createHabit,
  getHabits,
  completeHabit,
});

module.exports = {
  createHabit,
  getHabits,
  completeHabit,
};