require("dotenv").config();

const http = require("http");
const app = require("./src/app");
const pool = require("./src/config/db");

const PORT = process.env.PORT || 5000;

const start = async () => {
  try {
    await pool.query("SELECT NOW()");

    console.log("✅ Connexion à PostgreSQL réussie.");

    const server = http.createServer(app);

    server.listen(PORT, () => {
      console.log(
        `🚀 EduCMS API démarrée sur http://localhost:${PORT}`
      );
    });

  } catch (error) {
    console.error(
      "❌ Erreur de connexion PostgreSQL :",
      error.message
    );

    process.exit(1);
  }
};

start();