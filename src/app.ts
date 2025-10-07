import express from "express";
import path from "path";
import userRoutes from "./routes/userRoutes";
const app = express();

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.json());
app.use("/", userRoutes);

app.get("/auth-html", (req, res) => {
  res.render("auth");
});

app.post("/home", (req, res) => {
  res.render("home");
});

// 404
app.use((req, res) => res.status(404).json({ message: "Not Found" }));
// Middleware d'erreurs
app.use(
  (
    err: Error,
    req: express.Request,
    res: express.Response,
    next: express.NextFunction
  ) => {
    console.error(err.stack);
    res.status(500).json({ message: "Erreur interne" });
  }
);
export default app;
