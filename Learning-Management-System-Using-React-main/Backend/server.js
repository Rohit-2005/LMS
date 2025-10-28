const express = require("express");
const dotenv = require("dotenv");
const mongoose = require("mongoose");
const cors = require("cors");
const bodyParser = require("body-parser");

const authRoutes = require("./routes/authRoutes.js");
const studentRoutes = require("./routes/studentRoutes.js");
const batchRoutes = require("./routes/batchRoutes.js");
const markRoutes = require("./routes/markRoutes.js");

dotenv.config();
const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(bodyParser.urlencoded({ extended: true }));

// MongoDB connection
mongoose
  .connect(process.env.MONGODB_URI || "mongodb://localhost:27017/lms", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✅ MongoDB Connected Successfully"))
  .catch((err) => console.error("❌ MongoDB Connection Error:", err));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/students", studentRoutes);
app.use("/api/batches", batchRoutes);
app.use("/api/marks", markRoutes);

// Default route
app.get("/", (req, res) => {
  res.send("✅ LMS Backend Running Successfully");
});

// Server
const PORT = process.env.PORT || 5000;
const ENV = process.env.NODE_ENV || "development";

app.listen(PORT, () => {
  console.log(`
    ╔════════════════════════════════════════╗
    ║   Simple LMS Server is running on      ║
    ║   Port: ${PORT}                         ║
    ║   Environment: ${ENV}                   ║
    ╚════════════════════════════════════════╝
  `);
});
