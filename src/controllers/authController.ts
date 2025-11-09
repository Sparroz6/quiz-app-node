import { Request, Response } from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import User from "../models/userModel";
import { AuthRequest } from "../middleware/authMiddleware";

dotenv.config();

export const register = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    const wantsJSON =
      (req.headers["content-type"] || "").includes("application/json");

    if (!email || !password) {
      if (wantsJSON) {
        return res
          .status(400)
          .json({ message: "Email et mot de passe requis." });
      }
      return res
        .status(400)
        .render("register", { message: "Email et mot de passe requis." });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      if (wantsJSON) {
        return res
          .status(400)
          .json({ message: "Cet email est déjà utilisé." });
      }
      return res
        .status(400)
        .render("register", { message: "Cet email est déjà utilisé." });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      email,
      password: hashedPassword,
      role: "user",
    });

    await newUser.save();
    console.log(`Utilisateur créé : ${newUser.email} (${newUser.role})`);

    if (wantsJSON) {
      return res.status(201).json({
        message: "Utilisateur créé avec succès.",
        user: {
          id: newUser._id,
          email: newUser.email,
          role: newUser.role,
        },
      });
    }

    return res.redirect("/home");
  } catch (error: any) {
    console.error("Erreur lors de l'inscription :", error);

    const msg = "Erreur serveur. Réessayez plus tard.";

    const wantsJSON =
      (req.headers["content-type"] || "").includes("application/json");

    if (wantsJSON) {
      return res.status(500).json({ message: msg, error: error.message });
    }

    return res.status(500).render("register", { message: msg });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    // On regarde si la requête vient d'un fetch JSON
    const wantsJSON =
      (req.headers["content-type"] || "").includes("application/json");

    if (!email || !password) {
      if (wantsJSON) {
        return res
          .status(400)
          .json({ message: "Email et mot de passe requis." });
      }
      return res
        .status(400)
        .render("login", { message: "Email et mot de passe requis." });
    }

    const user = await User.findOne({ email });
    if (!user) {
      if (wantsJSON) {
        return res
          .status(401)
          .json({ message: "Email ou mot de passe incorrect." });
      }
      return res
        .status(401)
        .render("login", { message: "Email ou mot de passe incorrect." });
    }

    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      if (wantsJSON) {
        return res
          .status(401)
          .json({ message: "Email ou mot de passe incorrect." });
      }
      return res
        .status(401)
        .render("login", { message: "Email ou mot de passe incorrect." });
    }

    const token = jwt.sign(
      { userId: user._id, email: user.email, role: user.role },
      process.env.JWT_SECRET as string,
      { expiresIn: "1h" }
    );

    console.log(`Connexion réussie : ${user.email} (${user.role})`);

    if (wantsJSON) {
      // Réponse pour le front (login.ejs avec fetch)
      return res.status(200).json({
        message: "Connexion réussie.",
        token,
        user: {
          id: user._id,
          email: user.email,
          role: user.role,
        },
      });
    }

    // Cas formulaire classique (sans fetch)
    return res.redirect("/home");
  } catch (error: any) {
    console.error("Erreur lors de la connexion :", error);

    const msg = "Erreur serveur. Réessayez plus tard.";
    const wantsJSON =
      (req.headers["content-type"] || "").includes("application/json");

    if (wantsJSON) {
      return res.status(500).json({ message: msg, error: error.message });
    }

    return res.status(500).render("login", { message: msg });
  }
};

export const createAdmin = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user || req.user.role !== "admin") {
      return res.status(403).json({ message: "Accès interdit. Admin requis." });
    }

    const { email, password } = req.body;
    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Email et mot de passe requis pour créer un admin." });
    }

    const existingAdmin = await User.findOne({ email });
    if (existingAdmin) {
      return res.status(400).json({ message: "Cet email est déjà utilisé." });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newAdmin = new User({
      email,
      password: hashedPassword,
      role: "admin",
    });

    await newAdmin.save();
    console.log(`Nouvel admin créé : ${newAdmin.email}`);

    res.status(201).json({
      message: "Admin créé avec succès.",
      admin: {
        id: newAdmin._id,
        email: newAdmin.email,
        role: newAdmin.role,
      },
    });
  } catch (error: any) {
    console.error("Erreur lors de la création de l'admin :", error);
    res
      .status(500)
      .json({ message: "Erreur serveur.", error: error.message });
  }
};
