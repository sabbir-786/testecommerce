import { ShoppingCart, User, Search } from "lucide-react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { Input } from "../ui/input";
import { Button } from "../ui/button";

function ShopHeader() {
    const { cartItems } = useSelector((state) => state.shopCart);

    return (<>
        <header className="sticky top-0 z-50 w-full bg-white border-b shadow-md">
            <div className="flex items-center justify-between h-16 px-4 lg:px-10 gap-4">
                {/* Logo */}
                <Link
                    to="/shop/home"
                    className="text-3xl font-extrabold text-purple-700 tracking-tight hover:text-purple-900 transition-colors"
                >
                    meesho
                </Link>

                {/* Search Bar */}
                <div className="flex-1 max-w-2xl">
                    <div className="relative">
                        <Search className="absolute left-3 top-2.5 w-5 h-5 text-gray-500" />
                        <Input
                            placeholder="Search Saree, Kurti or Product Code"
                            className="pl-10 pr-4 py-2 border border-gray-300 rounded-full shadow-sm focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all"
                        />
                    </div>
                </div>

                {/* Nav Links */}
                <div className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-700">
                    <Link to="#" className="hover:text-purple-600 transition-colors">Become a Supplier</Link>
                    <Link to="#" className="hover:text-purple-600 transition-colors">Investor Relations</Link>
                </div>

                {/* Profile + Cart */}
                <div className="flex items-center gap-4">
                    <Link
                        to="/shop/account"
                        className="flex items-center gap-1 text-gray-700 hover:text-purple-700 transition"
                    >
                        <User className="w-5 h-5" />
                        <span className="hidden md:inline">Profile</span>
                    </Link>

                    <Link
                        to="/shop/checkout"
                        className="relative flex items-center gap-1 text-gray-700 hover:text-purple-700 transition"
                    >
                        <ShoppingCart className="w-5 h-5" />
                        <span className="hidden md:inline">Cart</span>
                        {cartItems?.items?.length > 0 && (
                            <span className="absolute top-[-6px] right-[-10px] bg-red-600 text-white text-xs font-bold px-1.5 rounded-full shadow">
                                {cartItems.items.length}
                            </span>
                        )}
                    </Link>
                </div>
            </div>
        </header>
    </>

    );
}

export default ShopHeader;
