// models/blog.model.js
import mongoose from "mongoose";

const blogSchema = new mongoose.Schema({
  title: String,
  content: String,

  // Relation → blog kis user ka hai
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  }

}, { timestamps: true });

export default mongoose.model("Blog", blogSchema);