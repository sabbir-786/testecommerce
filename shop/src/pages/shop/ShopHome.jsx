import CategoryDropdown from "@/components/shop/drop-category";
import BrandCategory from "./home/BrandCategory";
import CategorySection from "./home/CategorySection";
import DiscountBanner from "./home/DiscountBanner";
import ProductList from "./home/ProductList";
import PromoBanner from "./home/PromoBanner";
import SlideBrand from "./home/SlideBrand";

function ShoppingHome() {

    return (

        <div className="flex flex-col min-h-screen">
            {/* <CategoryDropdown /> */}
            {/* <PromoBanner /> */}
            {/* <CategorySection /> */}
            {/* <DiscountBanner /> */}
            {/* <BrandCategory /> */}
            {/* <SlideBrand /> */}

            <ProductList />
        </div>

    );
}

export default ShoppingHome;
