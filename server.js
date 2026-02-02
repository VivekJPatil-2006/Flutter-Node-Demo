const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();

// Middlewares
app.use(cors());
app.use(bodyParser.json());

// Test API
app.get("/", (req, res) => {
  res.send("Flutter + Node API Working");
});

// Example POST API (Login/Register type)
app.post("/login", (req, res) => {

  const { email, password } = req.body;

  if (email == "test@gmail.com" && password == "123456") {
    res.json({
      success: true,
      message: "Login Successful",
      token: "abc123xyz"
    });
  } else {
    res.json({
      success: false,
      message: "Invalid Credentials"
    });
  }
});

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});
