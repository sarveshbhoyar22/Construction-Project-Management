const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const gensalt = require("bcrypt");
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

UserSchema.pre('save',async function(next){
  if(!this.isModified('password')) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password,salt);
  next();
})

UserSchema.methods.comparePassword = function (candidate){
  return bcrypt.compare(candidate, this.password);
}

module.exports = mongoose.model("User", UserSchema);