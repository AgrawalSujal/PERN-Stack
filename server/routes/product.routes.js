import express from "express";
import dotenv from "dotenv";
import { createCategory, createProduct, deleteProductById, filterProduct, getAllProducts, getProductById, getProductStats, groupProductsByPrice, searchProducts, updateProductById, updateProductCategory } from "../controllers/product.controller.js";

const router = express.Router();

router.post("/create", createProduct);
router.post("/create-category", createCategory);
router.get("/all", getAllProducts);
router.get("/filter", filterProduct);
router.get("/search", searchProducts)
router.get("/group-by-price", groupProductsByPrice);
router.put("/update-category", updateProductCategory);
router.get("/stats", getProductStats);
router.get("/:id", getProductById);
router.put("/:id", updateProductById);
router.delete("/:id", deleteProductById);

export default router;