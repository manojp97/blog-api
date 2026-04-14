// controllers/blog.controller.js
import Blog from "../models/blog.model.js";

// CREATE BLOG
export const createBlog = async (req, res) => {
  const blog = await Blog.create({
    title: req.body.title,
    content: req.body.content,
    author: req.user.id // logged user
  });

  res.json(blog);
};

// GET ALL BLOGS
export const getBlogs = async (req, res) => {
  const blogs = await Blog.find()
    .populate("author", "name email"); // relation fetch

  res.json(blogs);
};

// DELETE BLOG
export const deleteBlog = async (req, res) => {
  await Blog.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
};