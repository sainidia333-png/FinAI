const express = require("express");

const router = express.Router();

const upload = require("../middleware/uploadMiddleware");

const { protect } = require("../middleware/authMiddleware");

const {
  uploadReceipt,
} = require("../controllers/receiptController");

router.post(
  "/upload",
  protect,
  upload.single("receipt"),
  uploadReceipt
);

module.exports = router;