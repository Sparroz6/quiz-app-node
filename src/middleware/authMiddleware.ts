import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

export interface AuthRequest extends Request {
  user?: {
    userId: string;
    email: string;
    role: "admin" | "user";
  };
}

export const authenticate = (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return res.status(401).json({ message: "Token manquant" });
    }

    const token = authHeader.split(" ")[1];
    if (!token) {
      return res.status(401).json({ message: "Format du token invalide" });
    }

    const secret = process.env.JWT_SECRET;
    if (!secret) {
      throw new Error("JWT_SECRET non défini dans .env");
    }

    const decoded = jwt.verify(token, secret) as {
      userId: string;
      email: string;
      role: "admin" | "user";
    };

    req.user = decoded;
    next();
  } catch (error) {
    console.error("Erreur d'authentification :", error);
    return res.status(401).json({ message: "Token invalide ou expiré" });
  }
};

// middleware pour vérifier le rôle
export const authorize = (roles: ("admin" | "user")[]) => {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    if (!req.user) {
      return res
        .status(401)
        .json({ message: "Utilisateur non authentifié" });
    }

    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ message: "Accès refusé" });
    }

    next();
  };
};
