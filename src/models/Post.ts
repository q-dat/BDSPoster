// models/Post.ts
import { Schema, model, models, Types } from "mongoose";

const PostSchema = new Schema({
  title: String,
  content: String,
  price: String,
  location: String,
  url: String,
  accountId: { type: Types.ObjectId, ref: "Account" },
  createdAt: { type: Date, default: Date.now },
});

export const Post = models.Post || model("Post", PostSchema);
