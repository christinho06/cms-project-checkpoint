require("dotenv").config();

const http = require("http");
const app = require("./src/app");
const { testConnection } = require("./src/config/db");

const PORT = process.env.PORT || 5000;


const start = async () => {

  const connected = await testConnection();

  if (!connected) {
    console.error("❌ Connexion PostgreSQL impossible");
    process.exit(1);
  }


  const server = http.createServer(app);


  server.listen(PORT, () => {
    console.log(`🚀 EduCMS API démarrée sur le port ${PORT}`);
  });

};


start();