// import Order from "../models/Order.js";

// export const getOrdersFullDetails = async (req, res) => {

//   try {

//     const orders = await Order.aggregate([

//       {
//         $lookup: {
//           from: "users",
//           localField: "userId",
//           foreignField: "_id",
//           as: "user"
//         }
//       },

//       { $unwind: "$user" },

//       {
//         $lookup: {
//           from: "products",
//           localField: "productId",
//           foreignField: "_id",
//           as: "product"
//         }
//       },

//       { $unwind: "$product" },

//       {
//         $lookup: {
//           from: "stores",
//           localField: "product.storeId",
//           foreignField: "_id",
//           as: "store"
//         }
//       },

//       { $unwind: "$store" },

//       {
//         $lookup: {
//           from: "categories",
//           localField: "product.categoryId",
//           foreignField: "_id",
//           as: "category"
//         }
//       },

//       { $unwind: "$category" },

//       {
//         $lookup: {
//           from: "deliveryboys",
//           localField: "deliveryBoyId",
//           foreignField: "_id",
//           as: "deliveryBoy"
//         }
//       },

//       { $unwind: "$deliveryBoy" }

//     ]);

//     res.json(orders);

//   } catch (error) {

//     res.status(500).json(error);

//   }

// };





import { Orders } from "../models/collections.js";

export const getDashboardData = async (req, res) => {
  try {

    const data = await Orders.aggregate([

      {
        $lookup: {
          from: "users",
          localField: "userId",
          foreignField: "_id",
          as: "user"
        }
      },
      { $unwind: "$user" },

      {
        $lookup: {
          from: "products",
          localField: "productId",
          foreignField: "_id",
          as: "product"
        }
      },
      { $unwind: "$product" },

      {
        $lookup: {
          from: "categories",
          localField: "product.categoryId",
          foreignField: "_id",
          as: "category"
        }
      },
      { $unwind: "$category" },

      {
        $lookup: {
          from: "stores",
          localField: "product.storeId",
          foreignField: "_id",
          as: "store"
        }
      },
      { $unwind: "$store" },

      {
        $lookup: {
          from: "areas",
          localField: "store.areaId",
          foreignField: "_id",
          as: "area"
        }
      },
      { $unwind: "$area" },

      {
        $lookup: {
          from: "deliveryboys",
          localField: "deliveryBoyId",
          foreignField: "_id",
          as: "deliveryBoy"
        }
      },
      { $unwind: "$deliveryBoy" },

      {
        $lookup: {
          from: "payouts",
          localField: "deliveryBoy._id",
          foreignField: "deliveryBoyId",
          as: "payouts"
        }
      },

      {
        $lookup: {
          from: "rewards",
          localField: "user._id",
          foreignField: "userId",
          as: "rewards"
        }
      },

      {
        $lookup: {
          from: "notifications",
          localField: "user._id",
          foreignField: "userId",
          as: "notifications"
        }
      }

    ]);

    res.json({
      message: "Dashboard Aggregated Data",
      data
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      error: error.message
    });

  }
};
