import { readFile, writeFile } from "fs/promises";
import bcrypt from "bcrypt";

import mongoose from "mongoose";
const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});
async function hashPassword(password: string): Promise<string> {
  const saltRounds = 10;
  const hashed = await bcrypt.hash(password, saltRounds);
  return hashed;
}
export default mongoose.model("User", userSchema);

const path = "data/users.json";
