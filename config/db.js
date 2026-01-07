require("dotenv").config(); 
const { Pool } = require("pg");
const pool = new Pool({
  user: process.env.DB_USER,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
  host: process.env.DB_HOST,
});

pool
  .connect()
  .then((client) => {
    console.log("📦 PostgreSQL connected successfully!");
    client.release();
  })
  .catch((err) => {
    console.error("❌ PostgreSQL connection error:", err.message);
  });

module.exports = { pool };
