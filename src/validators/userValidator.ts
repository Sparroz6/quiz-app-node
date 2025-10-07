import { body } from "express-validator";
export const createUserRules = [
  body("name").isString().notEmpty(),
  body("email").isEmail(),
];
