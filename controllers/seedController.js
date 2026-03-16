// import {
//   Category,
//   Store,
//   Product,
//   User,
//   DeliveryBoy,
//   Orders
// } from "../models/collections.js";

// export const seedData = async (req, res) => {
//   try {

//     // Create Category
//     const category = await Category.create({
//       name: "Sea Fish"
//     });

//     // Create Store
//     const store = await Store.create({
//       name: "DayCatch Store"
//     });

//     // Create Product with FK
//     const product = await Product.create({
//       name: "Salmon Fish",
//       price: 500,
//       categoryId: category._id,
//       storeId: store._id
//     });

//     // Create User
//     const user = await User.create({
//       name: "Naresh",
//       email: "naresh@test.com"
//     });

//     // Create Delivery Boy
//     const deliveryBoy = await DeliveryBoy.create({
//       name: "Ravi",
//       phone: "9999999999"
//     });

//     // Create Order with FK relations
//     const order = await Orders.create({
//       userId: user._id,
//       productId: product._id,
//       deliveryBoyId: deliveryBoy._id,
//       quantity: 2,
//       totalPrice: 1000,
//       status: "Placed"
//     });

//     res.status(200).json({
//       message: "Seed data inserted successfully",
//       data: {
//         category,
//         store,
//         product,
//         user,
//         deliveryBoy,
//         order
//       }
//     });

//   } catch (error) {

//     console.error("Seed Error:", error);

//     res.status(500).json({
//       message: "Error inserting seed data",
//       error: error.message
//     });

//   }
// };




// import {
//   Category,
//   Store,
//   Product,
//   User,
//   DeliveryBoy,
//   Orders
// } from "../models/collections.js";

// export const seedData = async (req, res) => {
//   try {

//     const category = await Category.create({ name: "Sea Fish" });

//     const store = await Store.create({ name: "DayCatch Store" });

//     const product = await Product.create({
//       name: "Salmon Fish",
//       price: 500,
//       categoryId: category._id,
//       storeId: store._id
//     });

//     const user = await User.create({
//       name: "Naresh",
//       email: "naresh@test.com"
//     });

//     const deliveryBoy = await DeliveryBoy.create({
//       name: "Ravi",
//       phone: "9999999999"
//     });

//     const order = await Orders.create({
//       userId: user._id,
//       productId: product._id,
//       deliveryBoyId: deliveryBoy._id,
//       quantity: 2,
//       totalPrice: 1000,
//       status: "Placed"
//     });

//     res.json({
//       message: "Seed data inserted successfully",
//       data: { category, store, product, user, deliveryBoy, order }
//     });

//   } catch (error) {

//     console.error(error);

//     res.status(500).json({
//       error: error.message
//     });

//   }
// };



import {
  Dashboard,
  Category,
  Tax,
  Id,
  Membership,
  Report,
  Notification,
  User,
  Product,
  Area,
  Store,
  Orders,
  Payouts,
  Rewards,
  DeliveryBoy,
  Pages,
  Feedback,
  Callback,
  Settings,
  CancellingReasons
} from "../models/collections.js";

export const seedData = async (req, res) => {
  try {

    const dashboard = await Dashboard.create({
      totalUsers: 120,
      totalOrders: 85,
      totalRevenue: 45000
    });

    const category = await Category.create({
      name: "Sea Fish"
    });

    const tax = await Tax.create({
      name: "GST",
      percentage: 5
    });

    const id = await Id.create({
      type: "ProductID",
      value: "P1001"
    });

    const membership = await Membership.create({
      name: "Gold",
      price: 999
    });

    const report = await Report.create({
      title: "Monthly Sales",
      month: "March"
    });

    const notification = await Notification.create({
      title: "Order Update",
      message: "Your order shipped"
    });

    const user = await User.create({
      name: "Naresh",
      email: "naresh@test.com"
    });

    const area = await Area.create({
      name: "Hyderabad"
    });

    const store = await Store.create({
      name: "DayCatch Store",
      areaId: area._id
    });

    const product = await Product.create({
      name: "Salmon Fish",
      price: 500,
      categoryId: category._id,
      storeId: store._id
    });

    const deliveryBoy = await DeliveryBoy.create({
      name: "Ravi",
      phone: "9999999999"
    });

    const order = await Orders.create({
      userId: user._id,
      productId: product._id,
      deliveryBoyId: deliveryBoy._id,
      quantity: 2,
      totalPrice: 1000,
      status: "Placed"
    });

    const payouts = await Payouts.create({
      deliveryBoyId: deliveryBoy._id,
      amount: 500,
      status: "Pending"
    });

    const rewards = await Rewards.create({
      userId: user._id,
      points: 50
    });

    const pages = await Pages.create({
      title: "About Us",
      content: "DayCatch Fish Delivery"
    });

    const feedback = await Feedback.create({
      userId: user._id,
      rating: 5,
      comment: "Excellent fish quality"
    });

    const callback = await Callback.create({
      phone: "8888888888",
      status: "Requested"
    });

    const settings = await Settings.create({
      currency: "INR",
      language: "English"
    });

    const cancellingReasons = await CancellingReasons.create({
      reason: "Customer changed mind"
    });

    res.json({
      message: "All 20 collections inserted successfully",
      data: {
        dashboard,
        category,
        tax,
        id,
        membership,
        report,
        notification,
        user,
        product,
        area,
        store,
        order,
        payouts,
        rewards,
        deliveryBoy,
        pages,
        feedback,
        callback,
        settings,
        cancellingReasons
      }
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      error: error.message
    });

  }
};
