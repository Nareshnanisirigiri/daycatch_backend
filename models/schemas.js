import mongoose from "mongoose";

const categorySchema = new mongoose.Schema({
  name: String,
  description: String
});

export const Category = mongoose.model("category", categorySchema);



const storeSchema = new mongoose.Schema({
  name: String,
  location: String
});

export const Store = mongoose.model("store", storeSchema);



const productSchema = new mongoose.Schema({
  name: String,
  price: Number,

  categoryId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "category"
  },

  storeId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "store"
  }
});

export const Product = mongoose.model("product", productSchema);



const userSchema = new mongoose.Schema({
  name: String,
  email: String
});

export const User = mongoose.model("user", userSchema);



const deliveryBoySchema = new mongoose.Schema({
  name: String,
  phone: String
});

export const DeliveryBoy = mongoose.model("delivery_boy", deliveryBoySchema);



const orderSchema = new mongoose.Schema({

  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "user"
  },

  productId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "product"
  },

  deliveryBoyId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "delivery_boy"
  },

  quantity: Number,
  totalPrice: Number
});

export const Orders = mongoose.model("orders", orderSchema);
