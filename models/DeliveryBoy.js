import mongoose from "mongoose";

const deliveryBoySchema = new mongoose.Schema({
  name: String,
  phone: String
});

export default mongoose.model("DeliveryBoy", deliveryBoySchema);
