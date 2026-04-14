// routes/comment.routes.js
import express from "express";
import { addComment, getComments } from "../controllers/comment.controller.js";
import verifyJWT from "../middleware/verifyJWT.js";

const router = express.Router();

router.post("/:blogId", verifyJWT, addComment);
router.get("/:blogId", getComments);

export default router;