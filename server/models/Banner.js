import mongoose from "mongoose";

const bannerSchema = new mongoose.Schema(
    {
        image: {
            type: String,
            required: true,
            trim: true,
        },
        type: {
            type: String,
            enum: ["promo", "discount"],
            required: true,
        },
    },
    { timestamps: true }
);

export default mongoose.model("Banner", bannerSchema);
