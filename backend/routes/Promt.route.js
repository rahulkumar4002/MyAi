import express from "express";
import { sendPromt } from "../controllers/promt.controler.js";
import userMiddleware from "../middleware/promt.middleware.js";


const router = express.Router();


router.post("/Promt" ,userMiddleware, sendPromt);

  
export default router;
