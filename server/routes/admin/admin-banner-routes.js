// routes/admin/bannerRoutes.js
import express from "express";
import {
    uploadBanner,
    getBanners,
    deleteBanner
} from "../../controller/admin/admin-banner-controller.js";
import { upload } from "../../helper/cloudinary.js";

const router = express.Router();

router.get("/banners", getBanners);
router.post("/banners", upload.single("my_file"), uploadBanner);
router.delete("/banners/:id", deleteBanner);

export default router;
