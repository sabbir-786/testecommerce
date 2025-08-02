import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            unique: true,
            trim: true,
            maxlength: 100, // Added a max length for product name
        },
        description: {
            type: String,
            required: true,
            trim: true,
            maxlength: 2000, // Added a max length for description
        },
        price: {
            type: Number,
            required: true,
            min: 0, // Price cannot be negative
        },
        quantity: {
            type: Number,
            required: true,
            min: 0, // Quantity cannot be negative
        },
        category: {
            type: mongoose.ObjectId, // Use mongoose.ObjectId for referencing
            ref: "Category", // Reference the 'Category' model you provided
            required: true,
        },
        brand: {
            type: String,
            required: true, // Assuming brand is a required field
            trim: true,
            maxlength: 50, // Added a max length for brand name
        },
        gender: {
            type: [String], // Array of strings to allow for multiple genders (e.g., "male", "female", "unisex")
            enum: ['male', 'female', 'unisex', 'boys', 'girls'], // Allowed values for gender
            required: false, // Making it optional, as some products might not have a specific gender
        },
        image: {
            type: String, // URL of the product image (Cloudinary or local path)
            required: true,
            trim: true,
        },
    },
    { timestamps: true } // Adds createdAt and updatedAt timestamps automatically
);

export default mongoose.model("Product", productSchema);
