/*import { Router, Request, Response, NextFunction } from "express";
import { listUsers, createUser } from "../controllers/userController";
import { createUserRules } from "../validators/userValidator";
import { validationResult } from "express-validator";
const router = Router();
router.get("/users", listUsers);
router.post(
  "/users",
  createUserRules,
  (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  },
  createUser
);
export default router;*/

import { Router } from "express";
import { listUsers, createUser } from "../controllers/userController";
const router = Router();
router.get("/users", listUsers);
router.post("/users", createUser);
export default router;
