import express from "express";

import { upload } from "../../helper/cloudinary.js"; // Multer upload middleware
import { createProduct, deleteProduct, editProduct, getAllProducts } from "../../controller/admin/admin-products-controller.js";

const router = express.Router(); // Initialize an Express router

// ---------------------- API ROUTES FOR PRODUCTS -------------------------

// Route to get all products
router.get("/products", getAllProducts);

// Route to create a new product.
// 'upload.single("my_file")' is Multer middleware that processes a single file upload
// with the field name "my_file" from the incoming form data.
router.post("/products", upload.single("my_file"), createProduct);

// Route to delete a product by its ID.
// ':id' is a route parameter that captures the product's ID from the URL.
router.delete("/products/:id", deleteProduct);

// Route to edit an existing product by its ID
router.put("/products/:id", upload.single("my_file"), editProduct); // Use PUT for updates

export default router; // Export the configured router
