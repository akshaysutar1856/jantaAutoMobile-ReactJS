const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Database Connection
mongoose
  .connect("mongodb://127.0.0.1:27017/bike_spare_part")
  .then(() => {
    console.log("Connected to the database!");
  })
  .catch((err) => {
    console.log("Cannot connect to the database!", err);
    process.exit();
  });

// Routes
const authRoutes = require("./routes/auth.routes");
app.use("/api/auth", authRoutes);

const inventoryRoutes = require("./routes/inventory.routes");
app.use("/api/inventory", inventoryRoutes);

const orderRoutes = require("./routes/order.routes");
app.use("/api/orders", orderRoutes);

const categoryRoutes = require("./routes/category.routes");
app.use("/api/categories", categoryRoutes);

const invoiceRoutes = require("./routes/invoice.routes");
app.use("/api/invoices", invoiceRoutes);

const customerRoutes = require("./routes/customer.routes");
app.use("/api/customers", customerRoutes);

const vendorRoutes = require("./routes/vendor.routes");
app.use("/api/vendors", vendorRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}.`);
});
