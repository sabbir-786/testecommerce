import Product from "../../models/Product.js"; // Path to your Product Mongoose model
import Category from "../../models/Category.js"; // Path to your Category Mongoose model
import Brand from "../../models/Brand.js";     // Path to your Brand Mongoose model
import { imageUploadUtil } from "../../helper/cloudinary.js"; // Path to your Cloudinary image upload utility

// ---------------------- PRODUCT CONTROLLERS -------------------------
// These functions handle the business logic for product-related operations.

/**
 * Get all products.
 * Fetches all products from the database, populates the category and brand fields,
 * and sorts them by creation date in descending order.
 *
 * @param {object} req - The Express request object.
 * @param {object} res - The Express response object.
 */
export const getAllProducts = async (req, res) => {
    try {
        // Find all products. The .populate() method is used to replace the
        // category and brand ObjectId references with the actual documents
        // from the Category and Brand collections, respectively.
        const products = await Product.find()
            .populate("category") // Populates the 'category' field with the actual Category document
            .populate("brand")    // Populates the 'brand' field with the actual Brand document
            .sort({ createdAt: -1 }); // Sorts the results by creation date in descending order (newest first)
        res.status(200).json(products); // Send the fetched products as a JSON response with a 200 OK status
    } catch (error) {
        // Log the error for debugging purposes
        console.error("Error fetching products:", error);
        // Send a 500 Internal Server Error response if something goes wrong
        res.status(500).json({ message: "Failed to fetch products", error: error.message });
    }
};

/**
 * Create a new product with image.
 * This function handles:
 * 1. Basic validation of incoming product data.
 * 2. Validation that the provided category and brand IDs correspond to existing documents.
 * 3. Checking for duplicate product names.
 * 4. Uploading the product image to Cloudinary.
 * 5. Saving the new product document to the database.
 *
 * @param {object} req - The Express request object (expected to contain body and file from multer).
 * @param {object} res - The Express response object.
 */
export const createProduct = async (req, res) => {
    try {
        // Destructure product fields from the request body
        const { name, description, price, quantity, category, brand, gender } = req.body;

        // Basic validation: Check if all required fields and an image file are present
        if (!name || !description || !price || !quantity || !category || !brand || !req.file) {
            return res.status(400).json({ message: "All product fields (name, description, price, quantity, category, brand) and an image are required." });
        }

        // Validate if the provided category ID exists in the Category collection
        const existingCategory = await Category.findById(category);
        if (!existingCategory) {
            return res.status(404).json({ message: "Category not found." });
        }

        // Validate if the provided brand ID exists in the Brand collection
        const existingBrand = await Brand.findById(brand);
        if (!existingBrand) {
            return res.status(404).json({ message: "Brand not found." });
        }

        // Check if a product with the same name already exists to prevent duplicates
        const existingProduct = await Product.findOne({ name });
        if (existingProduct) {
            return res.status(400).json({ message: "Product with this name already exists." });
        }

        // Upload the product image to Cloudinary.
        // The 'products' folder argument organizes images within your Cloudinary account.
        const uploadedImage = await imageUploadUtil(req.file, "products");

        // Create a new Product Mongoose document instance
        const newProduct = new Product({
            name,
            description,
            price: Number(price),       // Ensure price is stored as a Number
            quantity: Number(quantity), // Ensure quantity is stored as a Number
            category,                    // MongoDB ObjectId reference to the Category document
            brand,                       // MongoDB ObjectId reference to the Brand document
            // Handle gender: if provided, ensure it's an array. If not, default to an empty array.
            gender: gender ? (Array.isArray(gender) ? gender : [gender]) : [],
            image: uploadedImage,       // The secure URL returned by Cloudinary
        });

        // Save the new product document to the MongoDB database
        await newProduct.save();
        res.status(201).json(newProduct); // Send the newly created product as a JSON response with a 201 Created status
    } catch (error) {
        // Log the error for debugging purposes
        console.error("Error creating product:", error);
        // Send a 500 Internal Server Error response if something goes wrong
        res.status(500).json({ message: "Failed to create product", error: error.message });
    }
};

/**
 * Edit an existing product by ID.
 * This function handles:
 * 1. Finding the product by ID.
 * 2. Validating category and brand if they are updated.
 * 3. Handling optional image upload if a new file is provided.
 * 4. Updating the product details in the database.
 *
 * @param {object} req - The Express request object (expected to contain product ID in params, body, and optional file).
 * @param {object} res - The Express response object.
 */
export const editProduct = async (req, res) => {
    try {
        const { id } = req.params; // Get product ID from URL parameters
        const { name, description, price, quantity, category, brand, gender } = req.body;

        // Find the product to be updated
        const product = await Product.findById(id);
        if (!product) {
            return res.status(404).json({ message: "Product not found." });
        }

        // Prepare update object
        const updateFields = {};

        if (name) updateFields.name = name;
        if (description) updateFields.description = description;
        if (price !== undefined) updateFields.price = Number(price);
        if (quantity !== undefined) updateFields.quantity = Number(quantity);

        // Validate and update category if provided
        if (category) {
            const existingCategory = await Category.findById(category);
            if (!existingCategory) {
                return res.status(404).json({ message: "Category not found." });
            }
            updateFields.category = category;
        }

        // Validate and update brand if provided
        if (brand) {
            const existingBrand = await Brand.findById(brand);
            if (!existingBrand) {
                return res.status(404).json({ message: "Brand not found." });
            }
            updateFields.brand = brand;
        }

        // Handle gender update
        if (gender !== undefined) {
            updateFields.gender = Array.isArray(gender) ? gender : [gender];
        }

        // Handle image upload if a new file is provided
        if (req.file) {
            const uploadedImage = await imageUploadUtil(req.file, "products");
            updateFields.image = uploadedImage;
        }

        // Update the product in the database.
        // { new: true } returns the modified document rather than the original.
        // { runValidators: true } ensures that schema validators are run on update.
        const updatedProduct = await Product.findByIdAndUpdate(
            id,
            { $set: updateFields }, // Use $set to update only the provided fields
            { new: true, runValidators: true }
        )
            .populate("category")
            .populate("brand"); // Populate to return full category/brand details

        res.status(200).json(updatedProduct); // Send the updated product
    } catch (error) {
        console.error("Error editing product:", error);
        res.status(500).json({ message: "Failed to edit product", error: error.message });
    }
};

/**
 * Delete a product by ID.
 * Finds and deletes a product document from the database based on its ID.
 *
 * @param {object} req - The Express request object (expected to contain product ID in params).
 * @param {object} res - The Express response object.
 */
export const deleteProduct = async (req, res) => {
    try {
        const { id } = req.params; // Extract the product ID from the request parameters
        const deletedProduct = await Product.findByIdAndDelete(id); // Find and delete the product

        // If no product was found with the given ID, send a 404 Not Found response
        if (!deletedProduct) {
            return res.status(404).json({ message: "Product not found." });
        }

        // Send a 200 OK response with a success message and the ID of the deleted product
        res.status(200).json({ message: "Product deleted successfully", id });
    } catch (error) {
        // Log the error for debugging purposes
        console.error("Error deleting product:", error);
        // Send a 500 Internal Server Error response if something goes wrong
        res.status(500).json({ message: "Failed to delete product", error: error.message });
    }
};
