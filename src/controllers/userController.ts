import { Request, Response, NextFunction } from "express";
import { getUsers, addUser, User } from "../models/userModel";
export async function listUsers(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const users = await getUsers();
    res.json(users);
  } catch (err) {
    next(err);
  }
}
export async function createUser(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const { name, email } = req.body;
    const newUser: User = { id: Date.now(), name, email };
    await addUser(newUser);
    res.status(201).json(newUser);
  } catch (err) {
    next(err);
  }
}
