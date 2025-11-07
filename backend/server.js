// server.js - unified backend entry (CommonJS)
require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const helmet = require("helmet");
const morgan = require("morgan");
const cors = require("cors");
const bodyParser = require("body-parser");
const multer = require("multer");
const bcrypt = require("bcrypt");
const passportLib = require("passport");

require("./config/passport");
const Report = require("./modal/Report");
const response = require("./middleware/response");
const { analyzeReport } = require("./analyzer");

const app = express();
const upload = multer();

// ---------- Middleware ----------
app.use(helmet());
app.use(morgan("dev"));
app.use(
  cors({
    origin:
      (process.env.ALLOWED_ORIGINS || "")
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean) || "*",
    credentials: true,
  })
);
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// ---------- MongoDB Connection ----------
mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

app.use(response);
app.use(passportLib.initialize());

// ---------- Routes ----------
app.use("/api/auth", require("./routes/auth"));
app.use("/api/doctor", require("./routes/doctor"));
app.use("/api/patient", require("./routes/patient"));
app.use("/api/appointment", require("./routes/appointment"));
// app.use("/api/payment", require("./routes/payment"));



// ---------- Health Check ----------
app.get("/api/health", (req, res) =>
  res.ok({ time: new Date().toISOString(), service: "AI-MED" }, "OK")
);

// ---------- Report Analyzer API ----------
app.post("/api/analyze-report", upload.single("file"), async (req, res) => {
  try {
    if (!req.file || !req.file.buffer) {
      return res.status(400).json({ error: "No file uploaded" });
    }

    const filename = req.file.originalname || "report.pdf";
    const result = await analyzeReport(req.file.buffer, filename);
    res.json(result);
  } catch (err) {
    console.error("Report analysis error:", err);
    res.status(500).json({ error: err?.message || "Analysis failed" });
  }
});
app.get("/api/reports", async (req, res) => {
  try {
    const reports = await Report.find().sort({ uploadedAt: -1 });
    res.json(reports);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch reports" });
  }
});
app.post("/api/analyze-report", upload.single("file"), async (req, res) => {
  try {
    console.log("📄 File received:", req.file?.originalname, req.file?.size);

    if (!req.file || !req.file.buffer) {
      return res.status(400).json({ error: "No file uploaded" });
    }

    const filename = req.file.originalname || "report.pdf";
    const result = await analyzeReport(req.file.buffer, filename);

    // ✅ Save report to MongoDB
    const savedReport = await Report.create({
      filename,
      summary: result.summary,
      text: result.text,
      parameters: result.parameters,
      issues: result.issues,
    });

    console.log("✅ Report saved:", savedReport._id);

    res.json({
      message: "Report analyzed and saved successfully",
      report: savedReport,
    });
  } catch (err) {
    console.error("Report analysis error:", err);
    res.status(500).json({ error: err?.message || "Analysis failed" });
  }
});

// ✅ Add this right after the POST route
app.get("/api/reports", async (req, res) => {
  try {
    const reports = await Report.find().sort({ uploadedAt: -1 });
    res.json(reports);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch reports" });
  }
});



// ---------- Start Server ----------
const PORT = process.env.PORT || 8000;
app.listen(PORT, () =>
  console.log(`🚀 Server running on http://localhost:${PORT}`)
);

