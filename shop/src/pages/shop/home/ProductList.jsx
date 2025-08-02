import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Heart, ShoppingCart, Star, Tag, Package, Users, Eye } from 'lucide-react';
import { fetchAllFilteredProducts, fetchProductDetails } from '@/store/shopProductSlice';
import { fetchShopCategories } from '@/store/shopCategorySlice.js';
import { fetchShopBrands } from '@/store/shopBrandSlice.js';
import { useNavigate } from 'react-router-dom';
import { addToCart, fetchCartItems } from '@/store/shopCartSlice';
import { useSonner } from 'sonner';

function ProductList() {
    const dispatch = useDispatch();
    const { filteredProducts = [], loading, error } = useSelector((state) => state.shopProducts);
    const { cartItems } = useSelector((state) => state.shopCart);
    const { categories } = useSelector((state) => state.shopCategory);
    const { brands } = useSelector((state) => state.shopBrand);
    const [favorites, setFavorites] = useState(new Set());
    const { user } = useSelector((state) => state.shopAuth);
    const { toast } = useSonner(); // Added this line

    // Fetch all products on component mount
    useEffect(() => {
        dispatch(fetchAllFilteredProducts({}));
        dispatch(fetchShopCategories());
        dispatch(fetchShopBrands());
    }, [dispatch]);

    const navigate = useNavigate();

    const handleView = async (productId) => {
        await dispatch(fetchProductDetails(productId));
        navigate(`/shop/product/${productId}`);
    };

    // Helper functions to get brand/category names from their IDs
    const getBrandName = (brandId) => {
        const brand = brands?.find(b => b._id === brandId);
        return brand ? brand.name : 'Unknown Brand';
    };

    const getCategoryName = (categoryId) => {
        const category = categories?.find(c => c._id === categoryId);
        return category ? category.name : 'Unknown Category';
    };

    const toggleFavorite = (productId) => {
        setFavorites(prev => {
            const newFavorites = new Set(prev);
            if (newFavorites.has(productId)) {
                newFavorites.delete(productId);
            } else {
                newFavorites.add(productId);
            }
            return newFavorites;
        });
    };

    function handleAddtoCart(getCurrentProductId, getTotalStock) {
        console.log(cartItems);
        let getCartItems = cartItems.items || [];

        if (getCartItems.length) {
            const indexOfCurrentItem = getCartItems.findIndex(
                (item) => item.productId === getCurrentProductId
            );
            if (indexOfCurrentItem > -1) {
                const getQuantity = getCartItems[indexOfCurrentItem].quantity;
                if (getQuantity + 1 > getTotalStock) {
                    toast({
                        title: `Only ${getQuantity} quantity can be added for this item`,
                        variant: "destructive",
                    });
                    return;
                }
            }
        }

        dispatch(
            addToCart({
                userId: user?.id,
                productId: getCurrentProductId,
                quantity: 1,
            })
        ).then((data) => {
            if (data?.payload?.success) {
                dispatch(fetchCartItems(user?.id));
                toast({
                    title: "Product is added to cart",
                });
            }
        });
    }

    const ProductCard = ({ product }) => {
        const discount =
            product.discountPrice && product.price
                ? Math.round(((product.discountPrice - product.price) / product.discountPrice) * 100)
                : 0;

        return (
            <div className="group relative bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-500 overflow-hidden transform hover:-translate-y-1 hover:scale-[1.01]">
                {/* Image Section */}
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-t-2xl">
                    <img
                        src={
                            product?.images?.[0] ||
                            product?.image ||
                            "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=500&h=600&fit=crop"
                        }
                        alt={product?.name || "Product"}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        onError={(e) => {
                            e.target.src =
                                "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=500&h=600&fit=crop";
                        }}
                    />

                    {/* Discount & New Badges */}
                    <div className="absolute top-3 left-3 flex flex-col gap-2">
                        {discount > 0 && (
                            <span className="bg-red-500 text-white text-xs font-semibold px-2 py-1 rounded-full shadow">
                                -{discount}%
                            </span>
                        )}
                        {product?.isNew && (
                            <span className="bg-green-500 text-white text-xs font-semibold px-2 py-1 rounded-full shadow">
                                NEW
                            </span>
                        )}
                    </div>

                    {/* Favorite Icon */}
                    <button
                        onClick={() => toggleFavorite(product._id)}
                        className="absolute top-3 right-3 bg-white/90 backdrop-blur p-2 rounded-full shadow hover:scale-110 transition"
                    >
                        <Heart
                            size={18}
                            className={
                                favorites.has(product._id)
                                    ? "text-red-500 fill-current"
                                    : "text-gray-500 hover:text-red-500"
                            }
                        />
                    </button>

                    {/* Stock Status */}
                    <div className="absolute bottom-3 right-3">
                        <div
                            className={`px-2 py-1 text-[11px] rounded-full font-medium shadow ${product?.quantity > 10
                                ? "bg-green-500 text-white"
                                : product?.quantity > 0
                                    ? "bg-yellow-400 text-white"
                                    : "bg-red-500 text-white"
                                }`}
                        >
                            {product?.quantity > 0 ? `${product.quantity} left` : "Sold out"}
                        </div>
                    </div>
                </div>

                {/* Info Section */}
                <div className="p-4 space-y-3">
                    {/* Brand & Category */}
                    <div className="flex flex-wrap items-center justify-between text-xs text-gray-500">
                        <div className="flex items-center gap-1">
                            <Tag size={12} />
                            {typeof product.brand === "object" ? product.brand.name : getBrandName(product.brand)}
                        </div>
                        <div className="flex items-center gap-1">
                            <Package size={12} />
                            {typeof product.category === "object" && product.category !== null
                                ? product.category.name
                                : getCategoryName(product.category)}
                        </div>
                    </div>

                    {/* Product Name */}
                    <h2 className="font-semibold text-base sm:text-lg text-gray-900 line-clamp-2">
                        {product?.name || "Product Name"}
                    </h2>

                    {/* Rating */}
                    {product?.rating && (
                        <div className="flex items-center gap-1 text-sm text-gray-600">
                            {[...Array(5)].map((_, i) => (
                                <Star
                                    key={i}
                                    size={14}
                                    className={
                                        i < Math.floor(product.rating)
                                            ? "text-yellow-400 fill-current"
                                            : "text-gray-300"
                                    }
                                />
                            ))}
                            <span>({product.rating})</span>
                        </div>
                    )}

                    {/* Description */}
                    <p className="text-xs text-gray-500 line-clamp-2">{product?.description}</p>

                    {/* Gender */}
                    {product?.gender && (
                        <div className="flex items-center gap-1 text-xs text-gray-500">
                            <Users size={14} />
                            {(Array.isArray(product.gender) ? product.gender : [product.gender]).map((g, i) => (
                                <span
                                    key={i}
                                    className="px-2 py-0.5 bg-gray-100 rounded-md text-gray-700 capitalize text-[11px]"
                                >
                                    {g}
                                </span>
                            ))}
                        </div>
                    )}

                    {/* Pricing */}
                    <div className="flex items-center gap-2">
                        <span className="text-lg font-bold text-gray-900">
                            ₹{product?.price?.toLocaleString() || "0"}
                        </span>
                        {product?.discountPrice && (
                            <span className="text-sm text-gray-400 line-through">
                                ₹{product.discountPrice.toLocaleString()}
                            </span>
                        )}
                    </div>

                    {/* Actions */}
                    <div className="flex flex-col sm:flex-row gap-2 pt-2">
                        <button
                            onClick={() => handleAddtoCart(product._id, product.quantity)}
                            disabled={!product?.quantity}
                            className="w-full sm:w-auto flex-1 bg-gray-900 text-white text-sm py-2 rounded-lg hover:bg-gray-800 transition disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            <div className="flex justify-center items-center gap-2">
                                <ShoppingCart size={16} />
                                {product?.quantity > 0 ? "Add to Cart" : "Out of Stock"}
                            </div>
                        </button>
                        <button
                            onClick={() => handleView(product._id)}
                            className="w-full sm:w-auto px-4 py-2 border border-gray-900 text-sm text-gray-900 rounded-lg hover:bg-gray-900 hover:text-white transition"
                        >
                            View
                        </button>
                    </div>
                </div>
            </div>
        );
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50">
            <div className="max-w-7xl mx-auto px-6 py-12">
                {/* Error State */}
                {error && (
                    <div className="bg-red-50 border border-red-200 rounded-2xl p-6 text-red-700 mb-8">
                        <h3 className="font-semibold mb-2 text-lg">Unable to load products</h3>
                        <p>{error}</p>
                    </div>
                )}

                {/* Loading State */}
                {loading ? (
                    <div className="flex justify-center items-center h-96">
                        <div className="relative">
                            <div className="w-16 h-16 border-4 border-gray-200 border-t-gray-900 rounded-full animate-spin"></div>
                            <div className="mt-4 text-gray-600 font-medium">Loading products...</div>
                        </div>
                    </div>
                ) : Array.isArray(filteredProducts) && filteredProducts.length > 0 ? (
                    /* Products Grid */
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                        {filteredProducts.map((product) => (
                            <ProductCard key={product._id || Math.random()} product={product} />
                        ))}
                    </div>
                ) : (
                    /* Empty State */
                    <div className="text-center py-24">
                        <div className="text-gray-300 mb-6">
                            <Package size={80} className="mx-auto" />
                        </div>
                        <h3 className="text-2xl font-bold text-gray-600 mb-3">
                            No products available
                        </h3>
                        <p className="text-gray-500 text-lg">
                            Check back later for new arrivals!
                        </p>
                    </div>
                )}
            </div>

            <style jsx>{`
                .line-clamp-2 {
                    display: -webkit-box;
                    -webkit-line-clamp: 2;
                    -webkit-box-orient: vertical;
                    overflow: hidden;
                }
            `}</style>
        </div>
    );
}

export default ProductList;