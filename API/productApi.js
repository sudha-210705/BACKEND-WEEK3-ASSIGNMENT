import exp from "express";
import { ProductModel } from "../models/productmodel.js";

export const productRoute = exp.Router();


productRoute.post("/products", async (req, res, next) => {
  try {
    let productObj = req.body;

    let productDocument = new ProductModel(productObj);
    await productDocument.save();

    res.status(201).json({
      message: "Product created",
      payload: productDocument
    });
  } catch (err) {
    next(err);
  }
});

productRoute.get("/products", async (req, res, next) => {
  try {
    let products = await ProductModel.find();

    res.status(200).json({
      message: "All products",
      payload: products
    });
  } catch (err) {
    next(err);
  }
});


productRoute.get("/products/:pid", async (req, res, next) => {
  try {
    let { pid } = req.params;

    let product = await ProductModel.findById(pid);

    if (!product)
      return res.status(404).json({ message: "Product not found" });

    res.status(200).json({
      message: "Product",
      payload: product
    });
  } catch (err) {
    next(err);
  }
});


productRoute.put("/products/:pid", async (req, res, next) => {
  try {
    let { pid } = req.params;

    let updatedProduct = await ProductModel.findByIdAndUpdate(
      pid,
      req.body,
      { new: true }
    );

    if (!updatedProduct)
      return res.status(404).json({ message: "Product not found" });

    res.status(200).json({
      message: "Product updated",
      payload: updatedProduct
    });
  } catch (err) {
    next(err);
  }
});


productRoute.delete("/products/:pid", async (req, res, next) => {
  try {
    let { pid } = req.params;

    let deleted = await ProductModel.findByIdAndDelete(pid);

    if (!deleted)
      return res.status(404).json({ message: "Product not found" });

    res.status(200).json({
      message: "Product deleted"
    });
  } catch (err) {
    next(err);
  }
});


productRoute.get("/compare/:pid", async (req, res, next) => {
  try {
    let { pid } = req.params;

    let product = await ProductModel.findById(pid);
    if (!product)
      return res.status(404).json({ message: "Product not found" });

    // simple compare logic → find products in same brand
    let similarProducts = await ProductModel.find({
      brand: product.brand,
      _id: { $ne: pid }
    });

    res.status(200).json({
      message: "Comparison products",
      selectedProduct: product,
      similarProducts
    });

  } catch (err) {
    next(err);
  }
});

