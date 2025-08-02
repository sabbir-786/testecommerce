import mongoose from "mongoose";

const categorySchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            unique: true,
            trim: true,
        },
        image: {
            type: String, // URL of the image (Cloudinary or local path)
            required: true,
            trim: true,
        },
    },
    { timestamps: true }
);

export default mongoose.model("Category", categorySchema);
