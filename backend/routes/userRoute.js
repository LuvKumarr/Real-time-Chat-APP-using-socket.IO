import express from "express";
import { register,login,logout, getOtherUsers } from "../controllers/userControllers.js";
import isAuthenticated from "../middleware/isAuthenticated.js";

const router = express.Router();

router.route("/login").post(login);
router.route("/logout").get(logout);
router.route("/register").post(register);
router.route("/").get(isAuthenticated,getOtherUsers);   //jab bhi koi user ye route "/" pe hit krega -> tab getOtherUsers tabhi show hona chahiye jab user logged in ho

export default router;