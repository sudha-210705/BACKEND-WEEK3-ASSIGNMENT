// server.js
import exp from "express";
import mongoose from "mongoose";
import { productRoute } from "./API/productApi.js";
import { userRoute } from "./API/userApi.js";

const app = exp();
const port = 4000;

// body parser
app.use(exp.json());

// routes
app.use("/product-api", productRoute);
app.use("/user-api",userRoute)

// error handler
app.use((err, req, res, next) => {
  res.status(500).json({
    message: "error",
    reason: err.message
  });
});

// DB CONNECTION + SERVER START
async function connectDB() {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/ecomdb");
    console.log("Connected to MongoDB");

    app.listen(port, () => {
      console.log(`Server running on port ${port}`);
    });
  } catch (err) {
    console.log("DB connection error", err);
  }
}


connectDB();
