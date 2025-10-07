import { readFile, writeFile } from "fs/promises";

import mongoose from "mongoose";
const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  createdAt: { type: Date, default: Date.now },
});
export default mongoose.model("User", userSchema);

const path = "data/users.json";

/*export async function getUsers(): Promise<User[]> {
  const data = await readFile(path, "utf-8");
  return JSON.parse(data);
}

export async function addUser(user: User): Promise<void> {
  const users = await getUsers();
  users.push(user);
  await writeFile(path, JSON.stringify(users, null, 2), "utf-8");
}*/
