const express = require("express");
const http = require("http");
const socketIo = require("socket.io");
const dotenv = require("dotenv");
const cors = require("cors");
const fs = require("fs");
const connectDB = require("./config/db");

dotenv.config();
connectDB();

const app = express();
const server = http.createServer(app);

const PORT = process.env.PORT || 5000;

// ================= SOCKET (optional keep)
const io = socketIo(server, {
  cors: {
    origin: "http://localhost:3000",
    credentials: true
  }
});
app.set("io", io);

// ================= MIDDLEWARE
app.use(cors({ origin: "http://localhost:3000", credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ================= ROUTES
const authRoutes = require("./routes/authRoutes");
const employeeRoutes = require("./routes/EmployeeRoutes");
const teacherRoutes = require("./routes/teacherRoutes");
const adminRoutes = require("./routes/adminRoutes");
const liveClassRoutes = require("./routes/liveclassroutes");

app.use("/api/auth", authRoutes);
app.use("/api/employee", employeeRoutes);
app.use("/api/teacher", teacherRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/liveclasses", liveClassRoutes);   // ⭐ VERY IMPORTANT

app.get("/api", (req, res) => {
  res.send("API running...");
});

server.listen(PORT, () => {
  console.log("🚀 Server running on port", PORT);
});