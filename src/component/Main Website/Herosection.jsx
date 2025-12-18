import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Navigation, Pagination, EffectFade, Autoplay } from "swiper/modules";

function Herosection() {
  return (
    <>
      <section className="mt-8">
        <div className="container">
          <Swiper
            modules={[Navigation, Pagination, Autoplay, EffectFade]}
            slidesPerView={1}
            spaceBetween={10}
            loop={true}
            autoplay={{ delay: 2000, disableOnInteraction: false }}>
            <SwiperSlide
              style={{
                backgroundImage: "url(src/assets/images/slider/slider-1.jpg)",
                backgroundSize: "cover",
                borderRadius: "0.5rem",
                backgroundPosition: "center",
              }}>
              <div className="lg:py-32 p-12 lg:pl-12 xl:w-2/5 md:w-3/5">
                <span className="inline-block p-2 text-sm align-baseline leading-none rounded-lg bg-yellow-500 text-gray-900 font-semibold">
                  Opening Sale Discount 50%
                </span>
                <div className="my-7 flex flex-col gap-2">
                  <h1 className="text-gray-900 text-xl lg:text-5xl font-bold leading-tight">
                    SuperMarket For Fresh Grocery
                  </h1>
                  <p className="text-md font-light">
                    Introduced a new model for online grocery shopping and
                    convenient home delivery.
                  </p>
                </div>
                <a
                  href="#!"
                  className="btn inline-flex items-center gap-x-2 bg-gray-800 text-white border-gray-800 disabled:opacity-50 disabled:pointer-events-none hover:text-white hover:bg-gray-900 hover:border-gray-900 active:bg-gray-900 active:border-gray-900 focus:outline-none focus:ring-4 focus:ring-gray-300">
                  Shop Now
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="icon icon-tabler icon-tabler-arrow-right inline-block"
                    width={14}
                    height={14}
                    viewBox="0 0 24 24"
                    strokeWidth={2}
                    stroke="currentColor"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round">
                    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                    <path d="M5 12l14 0" />
                    <path d="M13 18l6 -6" />
                    <path d="M13 6l6 6" />
                  </svg>
                </a>
              </div>
            </SwiperSlide>
            <SwiperSlide
              style={{
                backgroundImage: "url(src/assets/images/slider/slider-2.jpg)",
                backgroundSize: "cover",
                borderRadius: "0.5rem",
                backgroundPosition: "center",
              }}>
              <div className="lg:py-32 lg:pl-12 lg:pr-6 px-12 py-12 xl:w-2/5 md:w-3/5">
                <span className="inline-block p-2 text-sm align-baseline leading-none rounded-lg bg-yellow-500 text-gray-900 font-semibold">
                  Free Shipping - orders over $100
                </span>
                <div className="my-7 flex flex-col gap-2">
                  <h2 className="text-gray-900 text-xl lg:text-5xl font-bold leading-tight">
                    Free Shipping on
                    <br />
                    orders over
                    <span className="text-green-600">$100</span>
                  </h2>
                  <p className="text-md font-light">
                    Free Shipping to First-Time Customers Only, After promotions
                    and discounts are applied.
                  </p>
                </div>
                <a
                  href="#!"
                  className="btn inline-flex items-center gap-x-2 bg-gray-800 text-white border-gray-800 disabled:opacity-50 disabled:pointer-events-none hover:text-white hover:bg-gray-900 hover:border-gray-900 active:bg-gray-900 active:border-gray-900 focus:outline-none focus:ring-4 focus:ring-gray-300">
                  Shop Now
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="icon icon-tabler icon-tabler-arrow-right inline-block"
                    width={14}
                    height={14}
                    viewBox="0 0 24 24"
                    strokeWidth={2}
                    stroke="currentColor"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round">
                    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                    <path d="M5 12l14 0" />
                    <path d="M13 18l6 -6" />
                    <path d="M13 6l6 6" />
                  </svg>
                </a>
              </div>
            </SwiperSlide>
            {/* Add more slides as needed */}
          </Swiper>
        </div>
      </section>
    </>
  );
}

export default Herosection;
