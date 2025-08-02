// src/pages/shop/Cart.jsx

import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import {
    ShoppingCart,
    Plus,
    Minus,
    Trash2,
    ArrowLeft,
    Tag,
    Package,
    Heart,
    CreditCard,
    Truck,
    Shield
} from 'lucide-react';
import { deleteCartItem, fetchCartItems, updateCartQuantity } from '@/store/shopCartSlice';


function Cart() {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { cartItems, isLoading } = useSelector((state) => state.shopCart);
    const { brands } = useSelector((state) => state.shopBrand);
    const { categories } = useSelector((state) => state.shopCategory);

    // You'll need to get userId from auth state or context
    const { user } = useSelector((state) => state.shopAuth);

    useEffect(() => {
        if (user) {
            dispatch(fetchCartItems(user));
        }
    }, [dispatch, user]);

    // Helper functions to get brand/category names from their IDs
    const getBrandName = (brandId) => {
        const brand = brands?.find(b => b._id === brandId);
        return brand ? brand.name : 'Unknown Brand';
    };

    const getCategoryName = (categoryId) => {
        const category = categories?.find(c => c._id === categoryId);
        return category ? category.name : 'Unknown Category';
    };

    const handleUpdateQuantity = async (productId, newQuantity) => {
        if (newQuantity <= 0) {
            handleRemoveFromCart(productId);
            return;
        }

        try {
            await dispatch(updateCartQuantity({
                user,
                productId,
                quantity: newQuantity
            })).unwrap();
        } catch (error) {
            console.error('Failed to update quantity:', error);
            // You can add toast notification here
        }
    };

    const handleRemoveFromCart = async (productId) => {
        try {
            await dispatch(deleteCartItem({ user, productId })).unwrap();
        } catch (error) {
            console.error('Failed to remove item:', error);
            // You can add toast notification here
        }
    };

    const handleClearCart = async () => {
        // If you have a clear cart API endpoint, use it
        // Otherwise, remove items one by one
        try {
            const deletePromises = cartItems.map(item =>
                dispatch(deleteCartItem({ user, productId: item.productId._id }))
            );
            await Promise.all(deletePromises);
        } catch (error) {
            console.error('Failed to clear cart:', error);
        }
    };

    // Calculate totals
    const subtotal = cartItems.reduce((sum, item) => {
        const price = item.productId?.price || 0;
        return sum + (price * item.quantity);
    }, 0);
    const shipping = subtotal > 500 ? 0 : 50; // Free shipping over ₹500
    const tax = Math.round(subtotal * 0.18); // 18% GST
    const total = subtotal + shipping + tax;

    const CartItem = ({ item }) => {
        const product = item.productId;
        const discount = product?.discountPrice && product?.price
            ? Math.round(((product.discountPrice - product.price) / product.discountPrice) * 100)
            : 0;

        return (
            <div className="bg-white rounded-2xl shadow-md p-6 hover:shadow-lg transition-all duration-300">
                <div className="flex flex-col sm:flex-row gap-4">
                    {/* Product Image */}
                    <div className="w-full sm:w-32 h-32 rounded-xl overflow-hidden bg-gray-100 flex-shrink-0">
                        <img
                            src={
                                product?.images?.[0] ||
                                product?.image ||
                                "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=300&h=300&fit=crop"
                            }
                            alt={product?.name || "Product"}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                                e.target.src = "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=300&h=300&fit=crop";
                            }}
                        />
                    </div>

                    {/* Product Details */}
                    <div className="flex-1 space-y-3">
                        <div className="flex justify-between items-start">
                            <div>
                                <h3 className="font-semibold text-lg text-gray-900 line-clamp-2">
                                    {product?.name || "Product Name"}
                                </h3>

                                {/* Brand & Category */}
                                <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 mt-1">
                                    <div className="flex items-center gap-1">
                                        <Tag size={12} />
                                        {typeof product?.brand === "object" ? product.brand.name : getBrandName(product?.brand)}
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <Package size={12} />
                                        {typeof product?.category === "object" && product.category !== null
                                            ? product.category.name
                                            : getCategoryName(product?.category)}
                                    </div>
                                </div>
                            </div>

                            {/* Remove Button */}
                            <button
                                onClick={() => handleRemoveFromCart(product?._id)}
                                disabled={isLoading}
                                className="text-gray-400 hover:text-red-500 p-1 rounded-lg hover:bg-red-50 transition disabled:opacity-50"
                            >
                                <Trash2 size={18} />
                            </button>
                        </div>

                        {/* Price */}
                        <div className="flex items-center gap-2">
                            <span className="text-lg font-bold text-gray-900">
                                ₹{product?.price?.toLocaleString() || "0"}
                            </span>
                            {product?.discountPrice && (
                                <>
                                    <span className="text-sm text-gray-400 line-through">
                                        ₹{product.discountPrice.toLocaleString()}
                                    </span>
                                    <span className="text-xs bg-red-100 text-red-600 px-2 py-0.5 rounded-full font-medium">
                                        -{discount}%
                                    </span>
                                </>
                            )}
                        </div>

                        {/* Quantity Controls */}
                        <div className="flex items-center justify-between">
                            <div className="flex items-center border border-gray-300 rounded-lg">
                                <button
                                    onClick={() => handleUpdateQuantity(product?._id, item.quantity - 1)}
                                    disabled={item.quantity <= 1 || isLoading}
                                    className="p-2 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition"
                                >
                                    <Minus size={16} />
                                </button>
                                <span className="px-4 py-2 border-x border-gray-300 min-w-[3rem] text-center">
                                    {item.quantity}
                                </span>
                                <button
                                    onClick={() => handleUpdateQuantity(product?._id, item.quantity + 1)}
                                    disabled={item.quantity >= (product?.quantity || 10) || isLoading}
                                    className="p-2 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition"
                                >
                                    <Plus size={16} />
                                </button>
                            </div>

                            {/* Item Total */}
                            <div className="text-right">
                                <div className="font-bold text-lg text-gray-900">
                                    ₹{((product?.price || 0) * item.quantity).toLocaleString()}
                                </div>
                                <div className="text-xs text-gray-500">
                                    ₹{product?.price || 0} × {item.quantity}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        );
    };

    if (isLoading) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50 flex justify-center items-center">
                <div className="relative">
                    <div className="w-16 h-16 border-4 border-gray-200 border-t-gray-900 rounded-full animate-spin"></div>
                    <div className="mt-4 text-gray-600 font-medium">Loading cart...</div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50">
            <div className="max-w-7xl mx-auto px-6 py-8">
                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => navigate('/shop/home')}
                            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition"
                        >
                            <ArrowLeft size={20} />
                            Continue Shopping
                        </button>
                        <div className="h-6 w-px bg-gray-300"></div>
                        <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
                            <ShoppingCart size={32} />
                            Shopping Cart
                            {cartItems.length > 0 && (
                                <span className="text-lg text-gray-500">({cartItems.length})</span>
                            )}
                        </h1>
                    </div>

                    {cartItems.length > 0 && (
                        <button
                            onClick={handleClearCart}
                            disabled={isLoading}
                            className="text-red-600 hover:text-red-700 font-medium transition disabled:opacity-50"
                        >
                            Clear Cart
                        </button>
                    )}
                </div>

                {cartItems.length === 0 ? (
                    /* Empty Cart */
                    <div className="text-center py-24">
                        <div className="text-gray-300 mb-6">
                            <ShoppingCart size={80} className="mx-auto" />
                        </div>
                        <h3 className="text-2xl font-bold text-gray-600 mb-3">
                            Your cart is empty
                        </h3>
                        <p className="text-gray-500 text-lg mb-8">
                            Looks like you haven't added anything to your cart yet
                        </p>
                        <button
                            onClick={() => navigate('/shop/home')}
                            className="bg-gray-900 text-white px-8 py-3 rounded-xl font-medium hover:bg-gray-800 transition"
                        >
                            Start Shopping
                        </button>
                    </div>
                ) : (
                    /* Cart with Items */
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Cart Items */}
                        <div className="lg:col-span-2 space-y-4">
                            {cartItems.map((item) => (
                                <CartItem key={`${item.productId._id}-${item.quantity}`} item={item} />
                            ))}
                        </div>

                        {/* Order Summary */}
                        <div className="lg:col-span-1">
                            <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-8">
                                <h2 className="text-xl font-bold text-gray-900 mb-6">Order Summary</h2>

                                <div className="space-y-4 mb-6">
                                    <div className="flex justify-between text-gray-600">
                                        <span>Subtotal ({cartItems.length} items)</span>
                                        <span>₹{subtotal.toLocaleString()}</span>
                                    </div>
                                    <div className="flex justify-between text-gray-600">
                                        <span>Shipping</span>
                                        <span className={shipping === 0 ? "text-green-600 font-medium" : ""}>
                                            {shipping === 0 ? "FREE" : `₹${shipping}`}
                                        </span>
                                    </div>
                                    <div className="flex justify-between text-gray-600">
                                        <span>Tax (GST 18%)</span>
                                        <span>₹{tax.toLocaleString()}</span>
                                    </div>
                                    <div className="border-t border-gray-200 pt-4">
                                        <div className="flex justify-between text-lg font-bold text-gray-900">
                                            <span>Total</span>
                                            <span>₹{total.toLocaleString()}</span>
                                        </div>
                                    </div>
                                </div>

                                {shipping > 0 && (
                                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-6">
                                        <p className="text-sm text-blue-700">
                                            Add ₹{(500 - subtotal).toLocaleString()} more for free shipping!
                                        </p>
                                    </div>
                                )}

                                <button
                                    onClick={() => navigate('/checkout')}
                                    disabled={isLoading}
                                    className="w-full bg-gray-900 text-white py-3 px-6 rounded-xl font-medium hover:bg-gray-800 transition flex items-center justify-center gap-2 mb-4 disabled:opacity-50"
                                >
                                    <CreditCard size={20} />
                                    Proceed to Checkout
                                </button>

                                {/* Trust Signals */}
                                <div className="space-y-3 text-sm text-gray-600">
                                    <div className="flex items-center gap-3">
                                        <Truck size={16} className="text-gray-400" />
                                        <span>Free shipping on orders over ₹500</span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <Shield size={16} className="text-gray-400" />
                                        <span>Secure checkout with SSL encryption</span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <Heart size={16} className="text-gray-400" />
                                        <span>30-day money-back guarantee</span>
                                    </div>
                                </div>
                            </div>
                        </div>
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

export default Cart;