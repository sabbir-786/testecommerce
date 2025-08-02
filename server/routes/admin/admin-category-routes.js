import express from "express";
import {
    getAllCategories,
    createCategory,
    deleteCategory,
    getAllBrands,
    createBrand,
    deleteBrand,
} from "../../controller/admin/admin-category-controller.js";
import { upload } from "../../helper/cloudinary.js";

const router = express.Router();

// Categories
router.get("/categories", getAllCategories);
router.post("/categories", upload.single("my_file"), createCategory);
router.delete("/categories/:id", deleteCategory);

// Brands
router.get("/brands", getAllBrands);
router.post("/brands", upload.single("my_file"), createBrand);
router.delete("/brands/:id", deleteBrand);

export default router;
