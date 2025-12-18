import { useEffect, useState } from "react";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import {
  Navigation,
  Pagination,
  Scrollbar,
  A11y,
  Autoplay,
} from "swiper/modules";
import axiosClient from "../api/axios";

function Categories(props) {
  const [Categories, setCategories] = useState([]);
  useEffect(() => {
    axiosClient.get(`/${props.type}`).then((res) => {
      setCategories(res.data.data);
    });
  }, []);

  const showcategories = Categories.map((category, key) => (
    <SwiperSlide className=" h-30 w-30 py-2" key={key}>
      <a href="#!">
        <div className="relative rounded-lg break-words border bg-white border-gray-300 transition duration-75 hover:transition hover:duration-500 ease-in-out hover:border-green-600 hover:shadow-md">
          <div className="py-4 text-center">
            <img
              src="src/assets/images/category/category-dairy-bread-eggs.jpg"
              alt="Grocery Ecommerce Template"
              className="mb-3 m-auto w-20"
            />
            <div className="text-base">{category.name}</div>
          </div>
        </div>
      </a>
    </SwiperSlide>
  ));

  return (
    <>
      <section className="my-8">
        <div className="container relative">
          <div className="flex flex-wrap">
            <div className="w-full">
              <h2 className="text-lg font-bold mb-5">Featured Categories</h2>
            </div>
          </div>
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            slidesPerView={2}
            spaceBetween={10}
            loop={true}
            autoplay={{ delay: 2000, disableOnInteraction: false }}
            navigation={{
              nextEl: ".swiper-next",
              prevEl: ".swiper-prev",
            }}
            breakpoints={{
              // عندما تكون الشاشة >= 320px
              320: {
                slidesPerView: 1,
                spaceBetween: 20,
              },
              // عندما تكون الشاشة >= 768
              480: {
                slidesPerView: 3,
                spaceBetween: 10,
              },
              // عندما تكون الشاشة >= 768
              768: {
                slidesPerView: 6,
                spaceBetween: 10,
              },
              // عندما تكون الشاشة >= 1024
              1024: {
                slidesPerView: 8,
                spaceBetween: 10,
              },
            }}>
            {showcategories}
            {/* Add more slides as needed */}
            {/* Add Pagination */}
            <div className="swiper-pagination" />
            {/* Add Navigation */}
          </Swiper>
          <div className="swiper-navigation flex gap-2 absolute top-2 right-5">
            <div className="swiper-prev cursor-pointer p-1 rounded-full border border-gray-500 hover:shadow-2xl">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="currentColor"
                class="size-6 text-gray-800">
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18"
                />
              </svg>
            </div>
            <div className="swiper-next  cursor-pointer p-1 rounded-full border border-gray-500 hover:shadow-2xl">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="currentColor"
                class="size-6 text-gray-800">
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
                />
              </svg>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Categories;
