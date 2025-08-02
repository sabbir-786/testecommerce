import { useRef, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { fetchShopBrands } from "@/store/shopBrandSlice";

function BrandCategory() {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const containerRef = useRef(null);

    const { brands, loading, error } = useSelector((state) => state.shopBrand);

    useEffect(() => {
        dispatch(fetchShopBrands());
    }, [dispatch]);

    const scroll = (offset) => {
        containerRef.current.scrollLeft += offset;
    };

    return (
        <div className="w-full px-4 py-6 bg-white">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold">Shop by Brand</h2>
                <Button
                    variant="outline"
                    onClick={() => navigate("/shop/brands")}
                    className="text-sm"
                >
                    View More
                </Button>
            </div>

            <div className="relative overflow-hidden">
                <button
                    className="absolute left-0 top-1/2 -translate-y-1/2 bg-white shadow-md z-10 p-2 rounded-full"
                    onClick={() => scroll(-300)}
                >
                    <ChevronLeft />
                </button>

                <div
                    ref={containerRef}
                    className="flex space-x-4 overflow-x-auto scrollbar-hide scroll-smooth px-10"
                >
                    {loading && <p>Loading...</p>}
                    {error && <p className="text-red-500">{error}</p>}

                    {brands.map((brand, index) => (
                        <div
                            key={index}
                            className="flex-shrink-0 w-40 bg-gray-100 rounded-full overflow-hidden shadow hover:shadow-lg transition cursor-pointer"
                            onClick={() => navigate(`/shop/listing?brand=${brand.name}`)}
                        >
                            <img
                                src={brand.image}
                                alt={brand.name}
                                className="w-full h-36 object-contain p-2"
                            />
                            <div className="p-2 text-center">
                                <p className="text-sm font-medium text-gray-800">{brand.name}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <button
                    className="absolute right-0 top-1/2 -translate-y-1/2 bg-white shadow-md z-10 p-2 rounded-full"
                    onClick={() => scroll(300)}
                >
                    <ChevronRight />
                </button>
            </div>
        </div>
    );
}

export default BrandCategory;
