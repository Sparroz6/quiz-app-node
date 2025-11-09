import express, { Request, Response } from "express";
import { register, login, createAdmin } from "../controllers/authController";
import { authenticate, authorize } from "../middleware/authMiddleware";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);

router.get("/profile", authenticate, (req: any, res: Response) => {
  if (!req.user) {
    return res.status(401).json({ message: "Utilisateur non connecté." });
  }

  res.json({
    message: "Profil de l'utilisateur",
    user: req.user,
  });
});

router.post("/create-admin", authenticate, authorize(["admin"]), createAdmin);

export default router;
