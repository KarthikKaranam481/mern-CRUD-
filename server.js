const path = require("path");
const app = require("./src/app");
require("dotenv").config({ path: path.resolve(__dirname, ".env") });
const { connectdb } = require("./src/config/db");

console.log("Loaded ENV:", {
  MONGO_URI: process.env.MONGO_URI,
  DB_NAME: process.env.DB_NAME,
  PORT: process.env.PORT,
});

const startserver = async () => {
  try {
    await connectdb();
    const port = process.env.PORT || 3000;
    app.listen(port, () => {
      console.log(`Server is running http://localhost:${port}`);
    });
  } catch (error) {
    console.error("Error starting server:", error);
  }
};

startserver();
