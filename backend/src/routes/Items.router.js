import express from "express";
import { getItems } from "../controllers/Item.controller.js";

const router = express.Router();

router.get("/", getItems);

export default router;
