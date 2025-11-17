import { useEffect, useState } from "react";
import axiosClient from "../api/axios";

function Categories(props) {
  const [Categories, setCategories] = useState([]);
  useEffect(() => {
    axiosClient.get(`/${props.type}`).then((res) => {
      setCategories(res.data.data);
    });
  }, []);

  const showcategories = Categories.map((category) => (
    <div className="swiper-slide">
      <a href="#!">
        <div className="relative rounded-lg break-words border bg-white border-gray-300 transition duration-75 hover:transition hover:duration-500 ease-in-out hover:border-green-600 hover:shadow-md">
          <div className="py-8 text-center">
            <img
              src="src/assets/images/category/category-dairy-bread-eggs.jpg"
              alt="Grocery Ecommerce Template"
              className="mb-3 m-auto"
            />
            <div className="text-base">{category.name}</div>
          </div>
        </div>
      </a>
    </div>
  ));

  return (
    <>
      <section className="mt-8">
        <div className="container">
          <div className="flex flex-wrap">
            <div className="w-full">
              <h2 className="text-lg absolute z-10">Featured Categories</h2>
            </div>
          </div>
          <div
            className="swiper-container swiper"
            id="swiper-1"
            data-pagination-type
            data-speed={400}
            data-space-between={20}
            data-pagination="false"
            data-navigation="true"
            data-autoplay="true"
            data-autoplay-delay={3000}
            data-effect="slide"
            data-breakpoints='{"480": {"slidesPerView": 2}, "768": {"slidesPerView": 3}, "1024": {"slidesPerView": 6}}'>
            <div className="swiper-wrapper py-12">
              {showcategories}
              {/* Add more slides as needed */}
            </div>
            {/* Add Pagination */}
            <div className="swiper-pagination" />
            {/* Add Navigation */}
            <div className="swiper-navigation">
              <div className="swiper-button-next top-[28px]" />
              <div className="swiper-button-prev top-[28px] !right-0 !left-auto mx-10" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Categories;
