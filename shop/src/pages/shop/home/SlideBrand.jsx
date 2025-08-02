// src/components/shop/SlideBrand.jsx
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/autoplay";

function SlideBrand() {
    const brands = [
        {
            id: 1,
            name: "Nike",
            logo: "https://upload.wikimedia.org/wikipedia/commons/a/a6/Logo_NIKE.svg"
        },
        {
            id: 2,
            name: "Adidas",
            logo: "https://upload.wikimedia.org/wikipedia/commons/2/20/Adidas_Logo.svg"
        },
        {
            id: 3,
            name: "Puma",
            logo: "https://upload.wikimedia.org/wikipedia/en/8/8b/Puma_AG.svg"
        },
        {
            id: 4,
            name: "Reebok",
            logo: "https://upload.wikimedia.org/wikipedia/en/1/1e/Reebok_2019_logo.svg"
        },
        {
            id: 5,
            name: "Under Armour",
            logo: "https://upload.wikimedia.org/wikipedia/commons/1/11/Under_armour_logo.svg"
        },
        {
            id: 6,
            name: "Vans",
            logo: "https://upload.wikimedia.org/wikipedia/commons/a/a6/Vans_logo.png"
        },
        {
            id: 7,
            name: "New Balance",
            logo: "https://upload.wikimedia.org/wikipedia/commons/8/89/New_Balance_logo.svg"
        },
        {
            id: 8,
            name: "Converse",
            logo: "https://upload.wikimedia.org/wikipedia/commons/2/2d/Converse_logo.svg"
        },
        {
            id: 9,
            name: "Fila",
            logo: "https://upload.wikimedia.org/wikipedia/commons/6/6e/Fila_logo.svg"
        },
        {
            id: 10,
            name: "ASICS",
            logo: "https://upload.wikimedia.org/wikipedia/commons/7/7c/Asics_Logo.svg"
        },
        {
            id: 11,
            name: "Skechers",
            logo: "https://upload.wikimedia.org/wikipedia/commons/2/28/Skechers_logo.svg"
        },
        {
            id: 12,
            name: "Jordan",
            logo: "https://upload.wikimedia.org/wikipedia/en/e/e8/Air_Jordan_logo.svg"
        }
    ];




    return (
        <div className="py-10 bg-white">
            <h2 className="text-2xl font-bold text-center mb-6">Our Brands</h2>
            <Swiper
                modules={[Autoplay]}
                slidesPerView={2}
                spaceBetween={20}
                loop={true}
                speed={8000}
                allowTouchMove={false} // prevent swiping or dragging
                autoplay={{
                    delay: 0,
                    disableOnInteraction: false,
                    pauseOnMouseEnter: false,
                }}
                breakpoints={{
                    640: { slidesPerView: 3 },
                    768: { slidesPerView: 4 },
                    1024: { slidesPerView: 6 },
                }}
            >
                {brands.map((brand) => (
                    <SwiperSlide key={brand.id}>
                        <div className="flex items-center justify-center p-4">
                            <img
                                src={brand.logo}
                                alt={brand.name}
                                className="h-16 object-contain grayscale hover:grayscale-0 transition duration-300"
                            />
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
}

export default SlideBrand;
