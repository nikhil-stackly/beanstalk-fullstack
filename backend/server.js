const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());

app.get("/", (req, res) => {
  res.send("Backend is running from Elastic Beanstalk 🚀");
});

app.get("/api", (req, res) => {
  res.json({ message: "Hello from backend API" });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
