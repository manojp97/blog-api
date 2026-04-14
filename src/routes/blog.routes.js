// routes/blog.routes.js
import express from "express";
import { createBlog, getBlogs, deleteBlog } from "../controllers/blog.controller.js";
import verifyJWT from "../middleware/verifyJWT.js";

const router = express.Router();

router.post("/", verifyJWT, createBlog);
router.get("/", getBlogs);
router.delete("/:id", verifyJWT, deleteBlog);

export default router;