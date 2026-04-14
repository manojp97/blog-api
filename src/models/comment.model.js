// models/comment.model.js
import mongoose from "mongoose";

const commentSchema = new mongoose.Schema({
  text: String,

  // kis user ne comment kiya
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },

  // kis blog pe comment hai
  blog: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Blog"
  }

}, { timestamps: true });

export default mongoose.model("Comment", commentSchema);