// import express from "express";
// import dotenv from "dotenv";
// import mongoose from "mongoose";
// import dns from "dns";

// import connectDB from "./config/db.js";
// import testDNS from "./utils/dnsTest.js";

// import {
//   Dashboard,
//   Category,
//   Tax,
//   Id,
//   Membership,
//   Report,
//   Notification,
//   User,
//   Product,
//   Area,
//   Store,
//   Orders,
//   Payouts,
//   Rewards,
//   DeliveryBoy,
//   Pages,
//   Feedback,
//   Callback,
//   Settings,
//   CancellingReasons
// } from "./models/collections.js";

// dotenv.config();

// // Prefer IPv4 for DNS resolution
// dns.setDefaultResultOrder("ipv4first");

// const app = express();
// app.use(express.json());

// async function startServer() {

//   // Test DNS first
//   const dnsOk = await testDNS();

//   if (!dnsOk) {
//     console.log("❌ DNS test failed. MongoDB Atlas will not connect.");
//     process.exit(1);
//   }

//   // Connect MongoDB
//   await connectDB();

//   app.get("/", async (req, res) => {

//     const collections = [
//       Dashboard,
//       Category,
//       Tax,
//       Id,
//       Membership,
//       Report,
//       Notification,
//       User,
//       Product,
//       Area,
//       Store,
//       Orders,
//       Payouts,
//       Rewards,
//       DeliveryBoy,
//       Pages,
//       Feedback,
//       Callback,
//       Settings,
//       CancellingReasons
//     ];

//     for (let model of collections) {
//       await model.create({});
//     }

//     res.send("Database and 20 collections created successfully");
//   });

//   const PORT = process.env.PORT || 5000;

//   app.listen(PORT, () => {
//     console.log(`🚀 Server running on port ${PORT}`);
//   });
// }

// startServer();







// import express from "express";
// import dotenv from "dotenv";
// import dns from "dns";

// import connectDB from "./config/db.js";
// import seedRoutes from "./routes/seedRoutes.js";

// dotenv.config();

// dns.setDefaultResultOrder("ipv4first");
// dns.setServers(["8.8.8.8", "8.8.4.4"]);

// const app = express();

// app.use(express.json());

// app.use("/api/seed", seedRoutes);

// async function startServer() {
//   try {

//     await connectDB();

//     const PORT = process.env.PORT || 5000;

//     app.listen(PORT, () => {
//       console.log(`🚀 Server running on port ${PORT}`);
//     });

//   } catch (error) {
//     console.error("Server error:", error);
//   }
// }

// startServer();





import express from "express";
import dotenv from "dotenv";
import dns from "dns";

import connectDB from "./config/db.js";
import seedRoutes from "./routes/seedRoutes.js";
import aggregationRoutes from "./routes/aggregationRoutes.js";

dotenv.config();

// Fix DNS for MongoDB Atlas
dns.setDefaultResultOrder("ipv4first");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const app = express();

// Middleware
app.use(express.json());

// Routes
app.use("/api/seed", seedRoutes);
app.use("/api", aggregationRoutes);

async function startServer() {
  try {

    // Connect MongoDB
    await connectDB();

    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
    });

  } catch (error) {
    console.error("Server error:", error);
  }
}

startServer();
