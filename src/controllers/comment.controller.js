// controllers/comment.controller.js
import Comment from "../models/comment.model.js";

// ADD COMMENT
export const addComment = async (req, res) => {
  const comment = await Comment.create({
    text: req.body.text,
    user: req.user.id,
    blog: req.params.blogId
  });

  res.json(comment);
};

// GET COMMENTS
export const getComments = async (req, res) => {
  const comments = await Comment.find({ blog: req.params.blogId })
    .populate("user", "name");

  res.json(comments);
};