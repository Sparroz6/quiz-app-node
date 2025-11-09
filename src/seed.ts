import mongoose from "mongoose";
import dotenv from "dotenv";
import bcrypt from "bcrypt";
import User from "./models/userModel";
import Quiz from "./models/quizModel";

dotenv.config();

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI as string);
    console.log("✅ Connecté à MongoDB");

    await User.deleteMany({});
    await Quiz.deleteMany({});

    const hashedAdminPassword = await bcrypt.hash("Admin123", 10);
    const hashedUserPassword = await bcrypt.hash("User123", 10);

    const admin = new User({
      email: "admin@quizapp.com",
      password: hashedAdminPassword,
      role: "admin",
    });

    const user = new User({
      email: "user@quizapp.com",
      password: hashedUserPassword,
      role: "user",
    });

    await admin.save();
    await user.save();

    console.log("Utilisateurs créés : admin et user");

    const vraiFauxQuiz = new Quiz({
      title: "Vrai ou Faux : les abeilles",
      type: "vrai/faux",
      questions: [
        "Les abeilles sont les seuls insectes capables de produire un aliment consommé par l’humain. (Réponse : Vrai)",
        "Une abeille peut piquer plusieurs fois sans mourir. (Réponse : Faux)",
        "Les abeilles communiquent entre elles grâce à une danse. (Réponse : Vrai)",
        "Le miel est produit à partir du pollen. (Réponse : Faux)",
        "Toutes les abeilles d’une ruche sont femelles sauf le mâle reproducteur. (Réponse : Vrai)",
      ],
      createdBy: "system",
    });

    const qcmQuiz = new Quiz({
      title: "QCM : L’exploration spatiale",
      type: "qcm",
      questions: [
        "Quel est le premier homme à avoir marché sur la Lune ?\nA. Neil Armstrong\nB. Yuri Gagarin\nC. Buzz Aldrin\nD. Michael Collins\nRéponse correcte : A",
        "Quelle planète est surnommée la planète rouge ?\nA. Jupiter\nB. Mars\nC. Saturne\nD. Vénus\nRéponse correcte : B",
        "Quel est le nom du télescope spatial lancé par la NASA en 1990 ?\nA. Kepler\nB. Webb\nC. Hubble\nD. Spitzer\nRéponse correcte : C",
        "Quelle planète possède le plus grand nombre de lunes connues ?\nA. Saturne\nB. Jupiter\nC. Uranus\nD. Neptune\nRéponse correcte : A",
        "Combien de temps met la lumière du Soleil pour atteindre la Terre ?\nA. 8 secondes\nB. 8 minutes\nC. 1 heure\nD. 24 heures\nRéponse correcte : B",
      ],
      createdBy: "system",
    });

    await vraiFauxQuiz.save();
    await qcmQuiz.save();

    console.log("Quiz insérés dans la base !");
    console.log("Base de données initialisée");
  } catch (error) {
    console.error("Erreur lors du seed :", error);
  } finally {
    await mongoose.disconnect();
    console.log("Déconnecté de MongoDB");
  }
};

seedDatabase();
