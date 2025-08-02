import Category from "../../models/Category.js";
import Brand from "../../models/Brand.js";
import { imageUploadUtil } from "../../helper/cloudinary.js";

// ---------------------- CATEGORY CONTROLLERS -------------------------

// Get all categories
export const getAllCategories = async (req, res) => {
    try {
        const categories = await Category.find().sort({ createdAt: -1 });
        res.status(200).json(categories);
    } catch (error) {
        res.status(500).json({ message: "Failed to fetch categories" });
    }
};

// Create a new category with image
export const createCategory = async (req, res) => {
    try {
        const name = req.body.name?.trim();

        if (!name || !req.file) {
            return res.status(400).json({ message: "Name and image are required" });
        }

        const existing = await Category.findOne({ name });
        if (existing) {
            return res.status(400).json({ message: "Category already exists" });
        }

        const uploadedImage = await imageUploadUtil(req.file, "categories");

        const newCategory = new Category({
            name,
            image: uploadedImage, // already a URL
        });

        await newCategory.save();
        res.status(201).json(newCategory);
    } catch (error) {
        res.status(500).json({ message: "Failed to create category" });
    }
};

// Delete a category
export const deleteCategory = async (req, res) => {
    try {
        const { id } = req.params;
        await Category.findByIdAndDelete(id);
        res.status(200).json({ message: "Category deleted", id });
    } catch (error) {
        res.status(500).json({ message: "Failed to delete category" });
    }
};

// ---------------------- BRAND CONTROLLERS -------------------------

// Get all brands
export const getAllBrands = async (req, res) => {
    try {
        const brands = await Brand.find().sort({ createdAt: -1 });
        res.status(200).json(brands);
    } catch (error) {
        res.status(500).json({ message: "Failed to fetch brands" });
    }
};

// Create a new brand with image
export const createBrand = async (req, res) => {
    try {
        const name = req.body.name?.trim();

        if (!name || !req.file) {
            return res.status(400).json({ message: "Name and image are required" });
        }

        const existing = await Brand.findOne({ name });
        if (existing) {
            return res.status(400).json({ message: "Brand already exists" });
        }

        const uploadedImage = await imageUploadUtil(req.file, "brands");

        const newBrand = new Brand({
            name,
            image: uploadedImage, // already a URL
        });

        await newBrand.save();
        res.status(201).json(newBrand);
    } catch (error) {
        res.status(500).json({ message: "Failed to create brand" });
    }
};

// Delete a brand
export const deleteBrand = async (req, res) => {
    try {
        const { id } = req.params;
        await Brand.findByIdAndDelete(id);
        res.status(200).json({ message: "Brand deleted", id });
    } catch (error) {
        res.status(500).json({ message: "Failed to delete brand" });
    }
};
