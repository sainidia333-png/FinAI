const Tesseract = require("tesseract.js");

const uploadReceipt = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        message: "No file uploaded",
      });
    }

    const result = await Tesseract.recognize(
      req.file.path,
      "eng"
    );

    const text = result.data.text;
    let title = "Unknown";
let amount = 0;

// Find amount like ₹799 or Rs.799
const amountMatch = text.match(/(?:₹|Rs\.?)\s?(\d+(?:\.\d+)?)/i);

if (amountMatch) {
  amount = Number(amountMatch[1]);
}

// Merchant Name
const lines = text.split("\n").filter(line => line.trim() !== "");

if (lines.length > 0) {
  title = lines[0];
}

    res.status(200).json({
      message: "Receipt processed successfully",
      extractedText: text,
      title,
  amount,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  uploadReceipt,
};