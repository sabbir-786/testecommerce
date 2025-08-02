// src/components/shop/CategorySection.jsx

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Card, CardContent } from "@/components/ui/card";
import { fetchShopCategories } from "@/store/shopCategorySlice";

function CategorySection() {
    const dispatch = useDispatch();
    const { categories, loading } = useSelector((state) => state.shopCategory);

    useEffect(() => {
        dispatch(fetchShopCategories());
    }, [dispatch]);

    return (
        <div className="py-8 px-4 max-w-7xl mx-auto">
            {loading ? (
                <p className="text-center text-gray-600">Loading categories...</p>
            ) : (
                <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-8 gap-6">
                    {categories.map((category, index) => (
                        <Card key={category._id || index} className="border-0 shadow-none text-center hover:scale-105 transition-transform">
                            <CardContent className="flex flex-col items-center justify-center gap-2 p-2">
                                <div className="w-24 h-24 bg-pink-100 rounded-full flex items-center justify-center overflow-hidden">
                                    <img
                                        src={category.image}
                                        alt={category.name}
                                        className="w-20 h-20 object-contain"
                                    />
                                </div>
                                <span className="text-sm font-medium text-gray-800">
                                    {category.name}
                                </span>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            )}
        </div>
    );
}

export default CategorySection;
