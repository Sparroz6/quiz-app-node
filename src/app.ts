import express from "express";
import path from "path";
import dotenv from "dotenv";
import authRoutes from "./routes/authRoutes";
import quizRoutes from "./routes/quizRoutes";
import { connectDB } from "./config/database";
import Quiz from "./models/quizModel";

dotenv.config();

const app = express();

// ---------- Connexion à MongoDB ----------
connectDB();

// ---------- Middlewares globaux ----------
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ---------- EJS ----------
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// ---------- Fichiers statiques ----------
// CSS
app.use("/css", express.static(path.join(__dirname, "views", "css")));

// JS (tes scripts front, comme play.js, qcm.js, etc.)
// ⚠️ Assure-toi que les .js générés sont bien dans ce dossier.
app.use("/js/pages", express.static(path.join(__dirname, "views", "ts", "pages")));

// ---------- Routes API ----------
app.use("/api/auth", authRoutes);
app.use("/api/quiz", quizRoutes);

// ---------- Routes EJS (pages) ----------

// Accueil
app.get("/", (req, res) => res.render("home"));
app.get("/home", (req, res) => res.render("home"));

// Auth / profil
app.get("/login", (req, res) => res.render("login"));
app.get("/register", (req, res) => res.render("register"));
app.get("/profile", (req, res) => res.render("profile"));
app.get("/result", (req, res) => res.render("result"));
app.get("/create-admin", (req, res) => res.render("create-admin"));

// Jouer
app.get("/play", (req, res) => res.render("play"));
app.get("/vrai-faux", (req, res) => res.render("vrai-faux"));
app.get("/qcm", (req, res) => res.render("qcm"));

// ---------- CREATE QUIZ : choix du type ----------

// Page de choix (formulaire titre + type)
app.get("/create-quiz", (req, res) => {
  console.log("GET /create-quiz");
  res.render("create-quiz");
});

// Traitement du formulaire de choix
app.post("/create-quiz", (req, res) => {
  console.log("POST /create-quiz body =", req.body);
  const { title, type } = req.body;

  if (!title || !type) {
    return res.status(400).render("create-quiz", {
      message: "Titre et type de quiz requis.",
    });
  }

  if (type === "vrai-faux") {
    return res.redirect(`/create-quiz-vf?title=${encodeURIComponent(title)}`);
  }

  if (type === "qcm") {
    return res.redirect(`/create-quiz-qcm?title=${encodeURIComponent(title)}`);
  }

  return res.status(400).render("create-quiz", {
    message: "Type de quiz invalide.",
  });
});

// Pages spécifiques de création
app.get("/create-quiz-vf", (req, res) => {
  console.log("GET /create-quiz-vf");
  res.render("create-quiz-vf");
});

app.get("/create-quiz-qcm", (req, res) => {
  console.log("GET /create-quiz-qcm");
  res.render("create-quiz-qcm");
});

// ---------- Liste des quiz (HTML) ----------
app.get("/liste-quiz", async (req, res) => {
  try {
    const quizzes = await Quiz.find();
    res.render("liste-quiz", { quizzes });
  } catch (error) {
    console.error("Erreur lors du chargement des quiz :", error);
    res.status(500).send("Erreur serveur");
  }
});

// ---------- 404 ----------
app.use((req, res) => res.status(404).render("404"));

// ---------- Middleware global d'erreurs ----------
app.use(
  (
    err: Error,
    req: express.Request,
    res: express.Response,
    next: express.NextFunction
  ) => {
    console.error("Erreur serveur :", err.stack);
    res.status(500).json({ message: "Erreur interne du serveur" });
  }
);

export default app;
