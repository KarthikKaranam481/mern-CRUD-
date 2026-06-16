const { MongoClient } = require("mongodb");
let db;
let client;

const normalizeEnv = (value, fallback) => {
  if (!value) return fallback;
  return (
    value
      .toString()
      .trim()
      .replace(/^['"]|['"]$/g, "") || fallback
  );
};

const connectdb = async () => {
  const uri = normalizeEnv(process.env.MONGO_URI, "mongodb://127.0.0.1:27017");
  const dbName = normalizeEnv(process.env.DB_NAME, "test");
  console.log("Mongo URI:", uri);
  console.log("Mongo DB name:", dbName);
  try {
    client = new MongoClient(uri);
    await client.connect();

    db = client.db(dbName);

    // Ensure users collection exists by creating it if it doesn't
    const collections = await db.listCollections().toArray();
    const usersExists = collections.some((col) => col.name === "users");

    if (!usersExists) {
      await db.createCollection("users");
      console.log("Users collection created");
    }

    console.log(`DB connected to database: ${dbName}`);
  } catch (error) {
    console.error("Database connection error:", error.message);
    throw error;
  }
};

const getdb = () => {
  if (!db) {
    throw new Error("Database not connected. Call connectdb() first.");
  }
  return db;
};

const closedb = async () => {
  if (client) {
    await client.close();
    console.log("Database connection closed");
  }
};

module.exports = {
  connectdb,
  getdb,
  closedb,
};
