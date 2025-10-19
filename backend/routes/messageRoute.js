import express from "express";
import { getMessage, sendMessage } from "../controllers/messageController.js";
import isAuthenticated from "../middleware/isAuthenticated.js";
const router = express.Router();

router.route("/send/:id").post(isAuthenticated,sendMessage);   //jisko bhejna hai uska id hai ye
router.route("/:id").get(isAuthenticated,getMessage);
export default router;