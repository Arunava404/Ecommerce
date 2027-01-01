import express from "express";
import {signupUser,loginUser,updateUser,deleteUser} from "../controllers/authController.js";

const router=express.Router();
router.post("/signup",signupUser);
router.post("/login",loginUser);
router.put("/update/:id",updateUser);
router.delete("/delete/:id",deleteUser);
export default router;