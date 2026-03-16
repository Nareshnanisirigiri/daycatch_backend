import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  phone: String,
  areaId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Area"
  }
}, { timestamps: true });

export default mongoose.model("User", userSchema);
