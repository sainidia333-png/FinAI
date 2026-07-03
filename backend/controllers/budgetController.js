const Budget = require("../models/Budget");

// Create or Update Budget
const setBudget = async (req, res) => {
  try {
    const { monthlyBudget } = req.body;

    let budget = await Budget.findOne({
      user: req.user._id,
    });

    if (budget) {
      budget.monthlyBudget = monthlyBudget;
      await budget.save();

      return res.status(200).json(budget);
    }

    budget = await Budget.create({
      user: req.user._id,
      monthlyBudget,
    });

    res.status(201).json(budget);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get Budget
const getBudget = async (req, res) => {
  try {
    const budget = await Budget.findOne({
      user: req.user._id,
    });

    if (!budget) {
      return res.status(404).json({
        message: "No budget found",
      });
    }

    res.status(200).json(budget);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  setBudget,
  getBudget,
};