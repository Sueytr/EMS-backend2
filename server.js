const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const dns = require("dns");
require("dotenv").config();

const app = express();

// Use Google & Cloudflare DNS
dns.setServers(["8.8.8.8", "1.1.1.1"]);

const employeeRoutes = require("./routes/employeeRoutes");
const loggerMiddleware = require("./middleware/loggerMiddleware");

// Middleware
app.use(cors());
app.use(express.json());
app.use(loggerMiddleware);

// Routes
app.use("/employees", employeeRoutes);

app.get("/", (req, res) => {
  res.send("Employee Management API Running");
});


// MongoDB Connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB Connected Successfully");
    console.log("📂 Connected Database:", mongoose.connection.name);
    console.log("🌐 Connected Host:", mongoose.connection.host);

    app.listen(process.env.PORT || 5100, () => {
      console.log(`🚀 Server Running on Port ${process.env.PORT || 5100}`);
    });
  })
  .catch((err) => {
    console.error("❌ MongoDB Connection Failed");
    console.error(err);
  });