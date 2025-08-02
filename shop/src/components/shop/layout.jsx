import { Outlet } from "react-router-dom";
import ShopHeader from "./header";
import CategoryDropdown from "./drop-category";
import Footer from "./Footer";

function ShopLayout() {
    return (
        <div className="flex flex-col min-h-screen bg-white overflow-hidden">
            {/* Header */}
            <ShopHeader />
            {/* Main Content */}
            <main className="flex-1 w-full">
                <Outlet />
            </main>
            <Footer />
        </div>
    );
}

export default ShopLayout;
