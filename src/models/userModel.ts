import { readFile, writeFile } from "fs/promises";

import mongoose from "mongoose";
const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  createdAt: { type: Date, default: Date.now },
});
export default mongoose.model("User", userSchema);

const path = "data/users.json";