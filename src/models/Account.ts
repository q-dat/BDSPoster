// models/Account.ts
import { Schema, model, models } from "mongoose";

const AccountSchema = new Schema({
  site: { type: String, required: true }, // e.g., batdongsan.com.vn
  username: { type: String, required: true },
  password: { type: String, required: true }, // WARNING: Should be encrypted in production (use bcrypt or similar)
  createdAt: { type: Date, default: Date.now },
});

export const Account = models.Account || model("Account", AccountSchema);
