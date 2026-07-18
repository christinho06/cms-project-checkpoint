const { Pool } = require("pg");
require("dotenv").config();

const pool = new Pool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  max: Number(process.env.DB_POOL_MAX) || 10,
  idleTimeoutMillis: Number(process.env.DB_IDLE_TIMEOUT) || 30000,
  connectionTimeoutMillis:
    Number(process.env.DB_CONNECTION_TIMEOUT) || 2000
});


const testConnection = async () => {
  try {

    const result = await pool.query("SELECT NOW()");

    console.log(
      "✅ PostgreSQL connecté :",
      result.rows[0].now
    );

    return true;

  } catch (error) {

    console.error(
      "❌ Erreur PostgreSQL :",
      error.message
    );

    return false;
  }
};


module.exports = {
  pool,
  testConnection
};