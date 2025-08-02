// src/components/shop/PromoBanner.jsx
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { fetchShopBanners } from "@/store/shopBannerSlice";

function PromoBanner() {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { banners, loading, error } = useSelector((state) => state.shopBanner);

    useEffect(() => {
        dispatch(fetchShopBanners());
    }, [dispatch]);

    const promoBanner = banners.find((b) => b.type === "promo") || banners[0];

    if (loading) return <div className="text-center py-10">Loading banner...</div>;
    if (error) return <div className="text-center py-10 text-red-500">Error loading banner</div>;
    if (!promoBanner) return null;

    return (
        <div className="relative w-full h-[500px] bg-gray-900 overflow-hidden">
            {/* Background Image */}
            <img
                src={promoBanner.image}
                alt={promoBanner.title || "Promotional Banner"}
                className="absolute inset-0 w-full h-full object-cover"
            />

            {/* Overlay Content */}
            <div className="absolute inset-0 flex flex-col items-end justify-center text-right px-8 md:px-16">


                <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 drop-shadow-lg">
                    {promoBanner.title || "Big Deals, Big Savings!"}
                </h1>
                <p className="text-white text-lg md:text-xl mb-6 max-w-xl drop-shadow">
                    {promoBanner.description || "Discover exclusive offers on the latest products. Don’t miss out on our limited-time discounts."}
                </p>
                <Button
                    onClick={() => navigate("/shop/listing")}
                    className="bg-white text-black font-semibold px-16 py-8 rounded-lg hover:bg-gray-100 transition  "
                >
                    Shop Now
                </Button>

            </div>
        </div>
    );
}

export default PromoBanner;
