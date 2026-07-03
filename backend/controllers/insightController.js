const Transaction = require("../models/Transaction");

const getInsights = async (req, res) => {
  try {
    const transactions = await Transaction.find({
      user: req.user._id,
    });

    let income = 0;
    let expense = 0;

    let largestExpense = {
      title: "",
      amount: 0,
    };

    transactions.forEach((transaction) => {
      if (transaction.type === "income") {
        income += transaction.amount;
      } else {
        expense += transaction.amount;

        if (transaction.amount > largestExpense.amount) {
          largestExpense = {
            title: transaction.title,
            amount: transaction.amount,
          };
        }
      }
    });

    const savings = income - expense;

    const insights = [];

    if (income === 0) {
      insights.push("⚠️ No income added yet.");
    }

    if (expense > income) {
      insights.push("🚨 Your expenses are higher than your income.");
    } else {
      insights.push("📈 Great! Your income is higher than your expenses.");
    }

    if (savings > 10000) {
      insights.push("🎉 Excellent savings this month!");
    } else if (savings > 0) {
      insights.push("😊 You are saving money. Keep it up!");
    } else {
      insights.push("⚠️ Try reducing unnecessary expenses.");
    }

    if (largestExpense.amount > 0) {
      insights.push(
        `💸 Your largest expense is ${largestExpense.title} (₹${largestExpense.amount}).`
      );
    }

    res.status(200).json({
      income,
      expense,
      savings,
      insights,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  getInsights,
};