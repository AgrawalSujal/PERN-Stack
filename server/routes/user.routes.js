import express from "express";
import { createProfile, createUser, getUsersWithOrders, getUsersWithProfiles } from "../controllers/user.controller.js";

const router = express.Router();

router.post("/create", createUser);
router.get("/all", getUsersWithOrders);
router.get("/all-profile", getUsersWithProfiles)
router.post("/create-profile", createProfile)

export default router;