import mongoose from "mongoose";

const storeSchema = new mongoose.Schema({
  name: String,
  areaId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Area"
  }
});

export default mongoose.model("Store", storeSchema);
