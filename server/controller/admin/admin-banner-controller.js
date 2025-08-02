import Banner from "../../models/Banner.js";
import { imageUploadUtil } from "../../helper/cloudinary.js";


export const uploadBanner = async (req, res) => {
    try {
        const { type } = req.body;

        if (!req.file || !type) {
            return res.status(400).json({ message: "Image file and type are required." });
        }

        const imageUrl = await imageUploadUtil(req.file, "banners");

        const newBanner = new Banner({ image: imageUrl, type });
        await newBanner.save();

        res.status(201).json(newBanner);
    } catch (error) {
        console.error("Banner upload error:", error);
        res.status(500).json({ message: "Failed to upload banner" });
    }
};


export const getBanners = async (req, res) => {
    try {
        const { type } = req.query;
        const filter = type ? { type } : {};
        const banners = await Banner.find(filter).sort({ createdAt: -1 });
        res.status(200).json(banners);
    } catch (error) {
        res.status(500).json({ message: "Failed to fetch banners" });
    }
};

export const deleteBanner = async (req, res) => {
    try {
        const { id } = req.params;
        const banner = await Banner.findById(id);
        if (!banner) return res.status(404).json({ message: "Banner not found" });

        await Banner.findByIdAndDelete(id);
        res.status(200).json({ message: "Banner deleted", id });
    } catch (error) {
        res.status(500).json({ message: "Failed to delete banner" });
    }
};