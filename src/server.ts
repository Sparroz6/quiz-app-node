import app from "./app";
import dotenv from "dotenv";
import { connectDB } from "./config/database";

dotenv.config();

const PORT = process.env.PORT || 3000;

const startServer = async () => {
  try {
    await connectDB();
    console.log("Connecté à MongoDB");

    app.listen(PORT, () => {
      console.log(`Serveur lancé sur http://localhost:${PORT}/home`);
    });
  } catch (error) {
    console.error("Erreur lors du démarrage du serveur :", error);
    process.exit(1);
  }
};

startServer();
