const { GoogleGenerativeAI } = require("@google/generative-ai");
const Transaction = require("../models/Transaction");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const chatWithAI = async (req, res) => {
  try {
    const { message } = req.body;

    const transactions = await Transaction.find({
      user: req.user._id,
    });

    let summary = "";

    transactions.forEach((t) => {
      summary += `${t.title} | ₹${t.amount} | ${t.type}\n`;
    });

    const prompt = `
You are an AI Financial Advisor.

Here are the user's transactions:

${summary}

User question:
${message}

Give a short, friendly, practical answer.
`;

    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash",
    });

    const result = await model.generateContent(prompt);

    res.json({
      reply: result.response.text(),
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  chatWithAI,
};