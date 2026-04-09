import express from "express"
const router = express.Router();

import { getAllProducts, getAllInventory, getProductById, createProduct, updateProduct, deleteProduct } from "../controllers/productControllers.js";
import { createSupplier } from "../controllers/supplierControllers.js";
router.get("/",getAllProducts);
router.get("/all-inventory/",getAllInventory);
router.get("/:id",getProductById);
router.post("/create-product/",createProduct);
router.post("/create-supplier/",createSupplier);
router.put("/:id",updateProduct);
router.delete("/:id",deleteProduct);

export default router;