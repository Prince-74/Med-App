const mongoose = require("mongoose");

const parameterSchema = new mongoose.Schema({
  name: String,
  value: String,
  status: {
    type: String,
    enum: ["normal", "high", "low", "unknown"],
    default: "unknown",
  },
});

const reportSchema = new mongoose.Schema(
  {
    filename: { type: String, required: true },
    summary: { type: String, default: "" },
    text: { type: String, default: "" },
    parameters: [parameterSchema],
    issues: [String],
    uploadedAt: { type: Date, default: Date.now },
  },
  { collection: "reports" }
);

module.exports = mongoose.model("Report", reportSchema);
