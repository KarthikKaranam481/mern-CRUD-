const express = require("express");
const userroute = require("./routes/user.route");

const app = express();

// JSON parser with error handling
app.use(express.json());

// Route handlers
app.use("/users", userroute);

// Global error handler for JSON parsing errors
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({
      success: false,
      message:
        "Invalid JSON format. Please ensure your request body is valid JSON.",
      error: err.message,
    });
  }

  // Handle other errors
  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal server error",
  });
});

module.exports = app;
