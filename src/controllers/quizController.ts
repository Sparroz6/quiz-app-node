import { Request, Response } from "express";
import Quiz from "../models/quizModel";
import { AuthRequest } from "../middleware/authMiddleware";

// --- Créer un quiz ---
export const createQuiz = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) {
      return res
        .status(401)
        .json({ message: "Utilisateur non authentifié." });
    }

    const { title, questions, type } = req.body;

    if (!title || !questions || !Array.isArray(questions) || questions.length === 0) {
      return res
        .status(400)
        .json({ message: "Titre et au moins une question sont requis." });
    }

    const newQuiz = new Quiz({
      title,
      questions,
      type: type || "vrai/faux", // ou "qcm" selon ce que tu envoies
      createdBy: req.user.userId,
    });

    await newQuiz.save();

    return res
      .status(201)
      .json({ message: "Quiz créé avec succès.", quiz: newQuiz });
  } catch (error) {
    console.error("Erreur création quiz :", error);
    return res.status(500).json({ message: "Erreur serveur." });
  }
};

// --- Tous les quiz (pour la page play) ---
export const getAllQuizzes = async (_req: Request, res: Response) => {
  try {
    const quizzes = await Quiz.find().populate("createdBy", "email role");
    return res.json(quizzes);
  } catch (error) {
    console.error("Erreur lors de la récupération des quiz :", error);
    return res.status(500).json({ message: "Erreur serveur." });
  }
};

// --- Quiz de l'utilisateur connecté (pour la page profil) ---
export const getUserQuizzes = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) {
      return res
        .status(401)
        .json({ message: "Utilisateur non authentifié." });
    }

    const quizzes = await Quiz.find({ createdBy: req.user.userId });
    return res.json(quizzes);
  } catch (error) {
    console.error(
      "Erreur lors de la récupération des quiz utilisateur :",
      error
    );
    return res.status(500).json({ message: "Erreur serveur." });
  }
};

// --- Récupère un quiz par son ID (pour jouer) ---
export const getQuizById = async (req: Request, res: Response) => {
  try {
    const quiz = await Quiz.findById(req.params.id);
    if (!quiz) {
      return res.status(404).json({ message: "Quiz introuvable." });
    }
    return res.json(quiz);
  } catch (error) {
    console.error("Erreur lors du chargement du quiz :", error);
    return res.status(500).json({ message: "Erreur serveur." });
  }
};

// --- Modifier un quiz ---
export const updateQuiz = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { title, questions, type } = req.body;

    const quiz = await Quiz.findById(id);
    if (!quiz) {
      return res.status(404).json({ message: "Quiz introuvable." });
    }

    if (!req.user) {
      return res
        .status(401)
        .json({ message: "Utilisateur non authentifié." });
    }

    const isAdmin = req.user.role === "admin";
    const isOwner = quiz.createdBy.toString() === req.user.userId;

    if (!isAdmin && !isOwner) {
      return res.status(403).json({ message: "Action non autorisée." });
    }

    if (title) quiz.title = title;
    if (questions && Array.isArray(questions) && questions.length > 0) {
      quiz.questions = questions;
    }
    if (type) quiz.type = type;

    await quiz.save();

    return res.json({ message: "Quiz modifié avec succès.", quiz });
  } catch (error) {
    console.error("Erreur mise à jour quiz :", error);
    return res.status(500).json({ message: "Erreur serveur." });
  }
};

// --- Supprimer une question d'un quiz (admin) ---
export const deleteQuestion = async (req: AuthRequest, res: Response) => {
  try {
    const { quizId, questionIndex } = req.params;

    const quiz = await Quiz.findById(quizId);
    if (!quiz) {
      return res.status(404).json({ message: "Quiz introuvable." });
    }

    if (!req.user || req.user.role !== "admin") {
      return res
        .status(403)
        .json({ message: "Action réservée à l'administrateur." });
    }

    const index = parseInt(questionIndex, 10);
    if (
      isNaN(index) ||
      index < 0 ||
      index >= (quiz.questions as any[]).length
    ) {
      return res
        .status(400)
        .json({ message: "Index de question invalide." });
    }

    (quiz.questions as any[]).splice(index, 1);
    await quiz.save();

    return res.json({ message: "Question supprimée avec succès.", quiz });
  } catch (error) {
    console.error("Erreur suppression question :", error);
    return res.status(500).json({ message: "Erreur serveur." });
  }
};

// --- Supprimer un quiz (admin OU créateur) ---
export const deleteQuiz = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;

    const quiz = await Quiz.findById(id);
    if (!quiz) {
      return res.status(404).json({ message: "Quiz introuvable." });
    }

    if (!req.user) {
      return res
        .status(401)
        .json({ message: "Utilisateur non authentifié." });
    }

    const isAdmin = req.user.role === "admin";
    const isOwner = quiz.createdBy.toString() === req.user.userId;

    if (!isAdmin && !isOwner) {
      return res.status(403).json({
        message: "Suppression réservée au créateur du quiz ou à l'admin.",
      });
    }

    await quiz.deleteOne();

    return res.json({ message: "Quiz supprimé avec succès." });
  } catch (error) {
    console.error("Erreur suppression quiz :", error);
    return res.status(500).json({ message: "Erreur serveur." });
  }
};
