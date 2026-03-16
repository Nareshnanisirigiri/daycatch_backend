import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  name: String,
  price: Number,

  categoryId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Category"
  },

  storeId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Store"
  }
});

export default mongoose.model("Product", productSchema);
