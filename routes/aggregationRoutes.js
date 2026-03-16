// import express from "express";
// import { getOrdersFullDetails } from "../controllers/aggregationController.js";

// const router = express.Router();

// router.get("/orders-full", getOrdersFullDetails);

// export default router;

import express from "express";
import { getDashboardData } from "../controllers/aggregationController.js";

const router = express.Router();

router.get("/dashboard", getDashboardData);

export default router;
