/*import { Request, Response, NextFunction } from "express";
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
}*/
import { Request, Response } from "express";
import User from "../models/userModel";
export async function listUsers(req: Request, res: Response) {
  const users = await User.find();
  res.json(users);
}
export async function createUser(req: Request, res: Response) {
  try {
    const user = await User.create(req.body);
    res.status(201).json(user);
  } catch (err) {
    res.status(400).json({ error: (err as Error).message });
  }
}
