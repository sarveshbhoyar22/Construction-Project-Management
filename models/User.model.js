const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      trim: true,
      required: true,
    },
    email: { type: String, unique: true, lowercase: true, required: true },
    password: { type: String, required: true, minlength: 6, select: false },
    role: {
      type: String,
      enum: ["admin", "project_manager", "subcontractor"],
      default: "subcontractor",
    },
    tokens: [{ type: String }],
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);