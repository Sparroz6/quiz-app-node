import jwt from "jsonwebtoken";
import { Request, Response, NextFunction} from "express";
export const login = (req: Request, res: Response) => {
  const { email, password } = req.body;
  // Vérification fictive (à remplacer par MongoDB + bcrypt)
  if (email === "test@test.com" && password === "1234") {
    const token = jwt.sign(
      { email, role: "user" }, // payload
      "secretkey", // clé de signature (à stocker en variable d'env.)
      { expiresIn: "1h" } // durée de validité
    );
    return res.json({ token });
  }
  return res.status(401).json({ message: "Identifiants invalides" });
};

export function authenticate(req: Request, res: Response, next: NextFunction) {
  const header = req.headers["authorization"];
  if (!header) {
    return res.status(401).json({ message: "Token manquant" });
  }
  const token = header.split(" ")[1];
  jwt.verify(token, "secretkey", (err, user) => {
    if (err) return res.status(403).json({ message: "Token invalide" });
    (req as any).user = user;
    next();
  });
}
