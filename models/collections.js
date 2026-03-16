import mongoose from "mongoose";

const emptySchema = new mongoose.Schema({}, { strict: false });

// Collections

export const Dashboard = mongoose.model("dashboard", emptySchema);

export const Category = mongoose.model("category", emptySchema);

export const Tax = mongoose.model("tax", emptySchema);

export const Id = mongoose.model("id", emptySchema);

export const Membership = mongoose.model("membership", emptySchema);

export const Report = mongoose.model("report", emptySchema);

export const Notification = mongoose.model("notification", emptySchema);

export const User = mongoose.model("user", emptySchema);

export const Product = mongoose.model("product", emptySchema);

export const Area = mongoose.model("area", emptySchema);

export const Store = mongoose.model("store", emptySchema);

export const Orders = mongoose.model("orders", emptySchema);

export const Payouts = mongoose.model("payouts", emptySchema);

export const Rewards = mongoose.model("rewards", emptySchema);

export const DeliveryBoy = mongoose.model("delivery_boy", emptySchema);

export const Pages = mongoose.model("pages", emptySchema);

export const Feedback = mongoose.model("feedback", emptySchema);

export const Callback = mongoose.model("callback", emptySchema);

export const Settings = mongoose.model("settings", emptySchema);

export const CancellingReasons = mongoose.model("cancelling_reasons", emptySchema);
