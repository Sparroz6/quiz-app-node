import express from "express";
import {
  getAllQuizzes,
  getQuizById,
  createQuiz,
  getUserQuizzes,
  updateQuiz,
  deleteQuiz,
  deleteQuestion,
} from "../controllers/quizController";
import { authenticate, authorize } from "../middleware/authMiddleware";

const router = express.Router();

router.get("/all", getAllQuizzes);

router.get("/mine", authenticate, authorize(["user", "admin"]), getUserQuizzes);

router.get("/:id", getQuizById);

router.post("/create", authenticate, authorize(["user", "admin"]), createQuiz);

router.put("/:id", authenticate, authorize(["user", "admin"]), updateQuiz);

router.delete(
  "/:quizId/questions/:questionIndex",
  authenticate,
  authorize(["admin"]),
  deleteQuestion
);

router.delete("/:id", authenticate, authorize(["user", "admin"]), deleteQuiz);

export default router;
