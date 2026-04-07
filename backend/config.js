import dotenv from "dotenv";

dotenv.config();   // ✅ now dotenv is defined

const JWT_USER_PASSWORD = process.env.JWT_PASSWORD;

export default {
  JWT_USER_PASSWORD
};
