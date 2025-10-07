import mongoose from "mongoose";
export async function connectDB() {
  try {
    await mongoose.connect("mongodb://localhost:27017/maBase");
    console.log("Connexion MongoDB réussie");
  } catch (err) {
    console.error("Erreur de connexion :", err);
    process.exit(1);
  }
}
