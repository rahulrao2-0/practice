import express from "express";
import {getUsers,createUser,getUserById,updateUser,deleteUser,loginUser} from "../controllers/users.js";
import authMiddleware, { isAdmin } from "../middleware/authMiddleware.js";

const router = express.Router();



router.get("/", authMiddleware, getUsers);
router.post("/",  createUser);
router.get("/:id", authMiddleware, getUserById);
router.put("/:id", authMiddleware, isAdmin, updateUser);
router.delete("/:id", authMiddleware, isAdmin, deleteUser);
router.post("/login", loginUser);

export default router;