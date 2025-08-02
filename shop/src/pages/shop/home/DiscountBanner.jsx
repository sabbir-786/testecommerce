// src/components/shop/PromoBanner.jsx
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { fetchShopBanners } from "@/store/shopBannerSlice";

function DiscountBanner() {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { banners, loading, error } = useSelector((state) => state.shopBanner);

    useEffect(() => {
        dispatch(fetchShopBanners());
    }, [dispatch]);

    // Optional: only show the first banner or filter promo type
    const dicountBanner = banners.find((b) => b.type === "discount") || banners[0];

    if (loading) return <div className="text-center py-10">Loading banner...</div>;
    if (error) return <div className="text-center py-10 text-red-500">Error loading banner</div>;
    if (!dicountBanner) return null;

    return (
        <div className="relative w-full h-[600px] bg-gray-900 overflow-hidden">
            {/* Background Image */}
            <img
                src={dicountBanner.image}
                alt={dicountBanner.title || "Promotional Banner"}
                className="absolute inset-0 w-full h-full object-cover"
            />

            {/* Overlay Content */}
            <div className="absolute inset-flex flex-col items-start justify-center text-right px-4">
                4 Images
            </div>
        </div>
    );
}

export default DiscountBanner;
