// src/pages/shop/ProductDetails.jsx

import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams, useNavigate } from "react-router-dom";
import {
    ArrowLeft,
    ShoppingCart,
    Heart,
    Star,
    Package,
    Tag,
    Users,
    Truck,
    Shield,
    RefreshCw
} from "lucide-react";
import { fetchProductDetails, clearProductDetails } from "@/store/shopProductSlice";
import { addToCart } from "@/store/shopCartSlice";

function ProductDetails() {
    const { id } = useParams();
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { selectedProduct, loading, error } = useSelector((state) => state.shopProducts);
    const { categories } = useSelector((state) => state.shopCategory);
    const { brands } = useSelector((state) => state.shopBrand);
    const { isLoading: cartLoading } = useSelector((state) => state.shopCart);

    // You'll need to get userId from auth state or context
    // const { user } = useSelector((state) => state.auth);
    const userId = "USER_ID_HERE"; // Replace with actual user ID from auth

    const [selectedImageIndex, setSelectedImageIndex] = useState(0);
    const [quantity, setQuantity] = useState(1);
    const [isFavorite, setIsFavorite] = useState(false);

    useEffect(() => {
        if (id) {
            dispatch(fetchProductDetails(id));
        }

        return () => {
            dispatch(clearProductDetails());
        };
    }, [dispatch, id]);

    // Helper functions to get brand/category names from their IDs
    const getBrandName = (brandId) => {
        const brand = brands?.find(b => b._id === brandId);
        return brand ? brand.name : 'Unknown Brand';
    };

    const getCategoryName = (categoryId) => {
        const category = categories?.find(c => c._id === categoryId);
        return category ? category.name : 'Unknown Category';
    };

    const handleQuantityChange = (change) => {
        const newQuantity = quantity + change;
        if (newQuantity >= 1 && newQuantity <= (selectedProduct?.quantity || 1)) {
            setQuantity(newQuantity);
        }
    };

    const handleAddToCart = async () => {
        try {
            await dispatch(addToCart({
                userId,
                productId: selectedProduct._id,
                quantity
            })).unwrap();

            // Show success message
            alert(`Added ${quantity} ${selectedProduct.name} to cart!`);

            navigate('/shop/cart');
        } catch (error) {
            console.error('Failed to add to cart:', error);
            alert('Failed to add item to cart. Please try again.');
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50 flex justify-center items-center">
                <div className="relative">
                    <div className="w-16 h-16 border-4 border-gray-200 border-t-gray-900 rounded-full animate-spin"></div>
                    <div className="mt-4 text-gray-600 font-medium">Loading product details...</div>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50 flex justify-center items-center">
                <div className="bg-red-50 border border-red-200 rounded-2xl p-8 text-red-700 max-w-md mx-auto">
                    <h3 className="font-semibold mb-2 text-lg">Error loading product</h3>
                    <p className="mb-4">{error}</p>
                    <button
                        onClick={() => navigate('/shop')}
                        className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition"
                    >
                        Back to Shop
                    </button>
                </div>
            </div>
        );
    }

    if (!selectedProduct) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50 flex justify-center items-center">
                <div className="text-center">
                    <Package size={80} className="mx-auto text-gray-300 mb-4" />
                    <h3 className="text-2xl font-bold text-gray-600 mb-3">Product not found</h3>
                    <button
                        onClick={() => navigate('/shop')}
                        className="bg-gray-900 text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition"
                    >
                        Back to Shop
                    </button>
                </div>
            </div>
        );
    }

    const {
        name = "No Name",
        description = "No description available.",
        price = 0,
        discountPrice,
        images = [],
        category,
        brand,
        quantity: stockQuantity = 0,
        rating,
        gender,
        isNew
    } = selectedProduct;

    const discount = discountPrice && price
        ? Math.round(((discountPrice - price) / discountPrice) * 100)
        : 0;

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50">
            <div className="max-w-7xl mx-auto px-6 py-8">
                {/* Back Button */}
                <button
                    onClick={() => navigate('/shop/home')}
                    className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-8 transition"
                >
                    <ArrowLeft size={20} />
                    Back to Products
                </button>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Images Section */}
                    <div className="space-y-4">
                        {/* Main Image */}
                        <div className="aspect-square w-full bg-white rounded-2xl shadow-lg overflow-hidden">
                            <img
                                src={
                                    images[selectedImageIndex] ||
                                    images[0] ||
                                    selectedProduct?.image ||
                                    "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=600&h=600&fit=crop"
                                }
                                alt={name}
                                className="w-full h-full object-cover"
                                onError={(e) => {
                                    e.target.src = "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=600&h=600&fit=crop";
                                }}
                            />
                        </div>

                        {/* Thumbnail Images */}
                        {images.length > 1 && (
                            <div className="flex gap-3 overflow-x-auto pb-2">
                                {images.map((image, index) => (
                                    <button
                                        key={index}
                                        onClick={() => setSelectedImageIndex(index)}
                                        className={`flex-shrink-0 w-20 h-20 rounded-xl overflow-hidden border-2 transition ${selectedImageIndex === index
                                            ? "border-gray-900"
                                            : "border-gray-200 hover:border-gray-400"
                                            }`}
                                    >
                                        <img
                                            src={image}
                                            alt={`${name} ${index + 1}`}
                                            className="w-full h-full object-cover"
                                            onError={(e) => {
                                                e.target.src = "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=600&h=600&fit=crop";
                                            }}
                                        />
                                    </button>
                                ))}
                            </div>
                        )}

                        {/* Show single image thumbnail if only one image or using product.image */}
                        {images.length <= 1 && selectedProduct?.image && (
                            <div className="flex gap-3">
                                <div className="w-20 h-20 rounded-xl overflow-hidden border-2 border-gray-900">
                                    <img
                                        src={selectedProduct.image}
                                        alt={name}
                                        className="w-full h-full object-cover"
                                        onError={(e) => {
                                            e.target.src = "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=600&h=600&fit=crop";
                                        }}
                                    />
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Product Info Section */}
                    <div className="space-y-6">
                        {/* Badges */}
                        <div className="flex gap-2">
                            {discount > 0 && (
                                <span className="bg-red-500 text-white text-sm font-semibold px-3 py-1 rounded-full">
                                    -{discount}% OFF
                                </span>
                            )}
                            {isNew && (
                                <span className="bg-green-500 text-white text-sm font-semibold px-3 py-1 rounded-full">
                                    NEW
                                </span>
                            )}
                            <span className={`text-sm font-medium px-3 py-1 rounded-full ${stockQuantity > 10
                                ? "bg-green-100 text-green-800"
                                : stockQuantity > 0
                                    ? "bg-yellow-100 text-yellow-800"
                                    : "bg-red-100 text-red-800"
                                }`}>
                                {stockQuantity > 0 ? `${stockQuantity} in stock` : "Out of stock"}
                            </span>
                        </div>

                        {/* Title */}
                        <h1 className="text-3xl lg:text-4xl font-bold text-gray-900">{name}</h1>

                        {/* Brand & Category */}
                        <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                            <div className="flex items-center gap-2">
                                <Tag size={16} />
                                <span>
                                    {typeof brand === "object" ? brand.name : getBrandName(brand)}
                                </span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Package size={16} />
                                <span>
                                    {typeof category === "object" && category !== null
                                        ? category.name
                                        : getCategoryName(category)}
                                </span>
                            </div>
                        </div>

                        {/* Rating */}
                        {rating && (
                            <div className="flex items-center gap-2">
                                <div className="flex items-center">
                                    {[...Array(5)].map((_, i) => (
                                        <Star
                                            key={i}
                                            size={20}
                                            className={
                                                i < Math.floor(rating)
                                                    ? "text-yellow-400 fill-current"
                                                    : "text-gray-300"
                                            }
                                        />
                                    ))}
                                </div>
                                <span className="text-gray-600">({rating}/5)</span>
                            </div>
                        )}

                        {/* Price */}
                        <div className="flex items-center gap-3">
                            <span className="text-3xl font-bold text-gray-900">
                                ₹{price?.toLocaleString()}
                            </span>
                            {discountPrice && (
                                <span className="text-xl text-gray-400 line-through">
                                    ₹{discountPrice.toLocaleString()}
                                </span>
                            )}
                        </div>

                        {/* Gender */}
                        {gender && (
                            <div className="flex items-center gap-2">
                                <Users size={16} className="text-gray-500" />
                                <div className="flex gap-2">
                                    {(Array.isArray(gender) ? gender : [gender]).map((g, i) => (
                                        <span
                                            key={i}
                                            className="px-3 py-1 bg-gray-100 rounded-full text-gray-700 capitalize text-sm"
                                        >
                                            {g}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Description */}
                        <div>
                            <h3 className="font-semibold text-gray-900 mb-2">Description</h3>
                            <p className="text-gray-600 leading-relaxed">{description}</p>
                        </div>

                        {/* Quantity Selector */}
                        {stockQuantity > 0 && (
                            <div className="flex items-center gap-4">
                                <span className="font-medium text-gray-900">Quantity:</span>
                                <div className="flex items-center border border-gray-300 rounded-lg">
                                    <button
                                        onClick={() => handleQuantityChange(-1)}
                                        disabled={quantity <= 1}
                                        className="px-3 py-2 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition"
                                    >
                                        -
                                    </button>
                                    <span className="px-4 py-2 border-x border-gray-300">{quantity}</span>
                                    <button
                                        onClick={() => handleQuantityChange(1)}
                                        disabled={quantity >= stockQuantity}
                                        className="px-3 py-2 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition"
                                    >
                                        +
                                    </button>
                                </div>
                            </div>
                        )}

                        {/* Action Buttons */}
                        <div className="flex gap-4">
                            <button
                                onClick={handleAddToCart}
                                disabled={stockQuantity === 0 || cartLoading}
                                className="flex-1 bg-gray-900 text-white py-3 px-6 rounded-xl font-medium hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition flex items-center justify-center gap-2"
                            >
                                <ShoppingCart size={20} />
                                {cartLoading ? "Adding..." : stockQuantity > 0 ? "Add to Cart" : "Out of Stock"}
                            </button>
                            <button
                                // onClick={toggleFavorite}
                                className="px-4 py-3 border border-gray-300 rounded-xl hover:bg-gray-50 transition"
                            >
                                <Heart
                                    size={20}
                                    className={isFavorite ? "text-red-500 fill-current" : "text-gray-500"}
                                />
                            </button>
                        </div>

                        {/* Features */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-gray-200">
                            <div className="flex items-center gap-3 text-sm text-gray-600">
                                <Truck size={20} className="text-gray-400" />
                                <span>Free Shipping</span>
                            </div>
                            <div className="flex items-center gap-3 text-sm text-gray-600">
                                <Shield size={20} className="text-gray-400" />
                                <span>Secure Payment</span>
                            </div>
                            <div className="flex items-center gap-3 text-sm text-gray-600">
                                <RefreshCw size={20} className="text-gray-400" />
                                <span>Easy Returns</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ProductDetails;