import { useParams, useNavigate } from "react-router-dom";
import { useProduct } from "./component/context/productContext";
import { useEffect, useMemo, useRef, useState } from "react";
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

export default function Productdetails() {
  const nav = useNavigate();
  const [showporduct, setshowporduct] = useState(null);
  // const [productdetail, setproductdetail] = useState({});
  const { id } = useParams();
  const { Allproducts } = useProduct();
  const slideref = useRef();
  const productDetail = useMemo(() => {
    if (id && Allproducts) {
      return Allproducts.find((product) => product.id === parseInt(id));
    }
    return null;
  }, [id, Allproducts]);

  function handelcolse() {
    document.getElementById("product_modal").classList.add("hidden");
    nav("/home");
  }

  function showimage(e) {
    const imgsrc = e.target.src;
    const mainSlide = document.querySelector(".main-slide");

    console.log(slideref.current.swiper);
  }

  return (
    <>
      <div
        className="animate-fade-in  w-full overflow-auto modal fade bg-white/25 z-5 fixed top-0 right-0 left-0 bottom-0 content-center  "
        id="product_modal">
        <div className="w-[90%] h-auto mt-7 relative rounded-2xl  bg-white  mx-auto">
          <div className="modal-content">
            <div className="modal-body p-8">
              <div className="absolute top-0 right-0 p-3">
                <button
                  type="button"
                  onClick={handelcolse}
                  className="btn-close cursor-pointer"
                  data-bs-dismiss="modal"
                  aria-label="Close">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="icon icon-tabler icon-tabler-x text-gray-700"
                    width={24}
                    height={24}
                    viewBox="0 0 24 24"
                    strokeWidth={2}
                    stroke="currentColor"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round">
                    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                    <path d="M18 6l-12 12" />
                    <path d="M6 6l12 12" />
                  </svg>
                </button>
              </div>
              {productDetail ? (
                <div className="flex flex-wrap h-full">
                  <div className=" md:w-1/2 h-full ">
                    {/* img slide */}
                    <div className="relative h-[80%] pb-10">
                      <Swiper
                        modules={[Navigation, Pagination, Autoplay]}
                        slidesPerView={1}
                        spaceBetween={10}
                        loop={true}
                        autoplay={{ delay: 2000, disableOnInteraction: false }}
                        navigation={{
                          nextEl: ".swiper-next",
                          prevEl: ".swiper-prev",
                        }}
                        className="content-center h-full">
                        {productDetail.images.map((image) => (
                          <SwiperSlide
                            className="zoom rounded-xl w-full h-full "
                            // onmousemove="zoom(event)"
                            // style={{
                            //   backgroundImage: `${image.url}`,
                            // }}
                          >
                            {/* img */}
                            <img
                              className="main-slide object-cover mx-auto h-100 rounded-xl"
                              src={image.url}
                              alt
                            />
                          </SwiperSlide>
                        ))}
                      </Swiper>
                      {/* swiper navigation */}
                      <div className="swiper-navigation flex gap-2 ">
                        <div className="swiper-prev cursor-pointer bg-white p-1 rounded-full border absolute top-[50%] left-0 -translate-y-1/2 z-2 border-gray-500 hover:shadow-2xl">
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
                        <div className="swiper-next  cursor-pointer bg-white p-1 rounded-full border  absolute top-[50%] right-0 -translate-y-1/2 z-2 border-gray-500 hover:shadow-2xl">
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
                    {/* product tool */}
                    <div className="product-tools">
                      {/* swiper-pagination*/}
                      <Swiper
                        // modules={[Navigation]}
                        slidesPerView={4}
                        spaceBetween={5}
                        loop={false}
                        className="h-[20%]">
                        <div
                          className="thumbnails flex gap-3"
                          id="productModalThumbnails">
                          {productDetail.images.map((image) => (
                            <SwiperSlide className="w-1/4">
                              <div className="thumbnails-img ">
                                <img
                                  src={image.url}
                                  className="object-cover w-full h-20"
                                  alt
                                  onClick={showimage}
                                />
                              </div>
                            </SwiperSlide>
                          ))}
                        </div>
                        {/* <SwiperSlide className="swiper-pagination "></SwiperSlide> */}
                      </Swiper>
                    </div>
                  </div>
                  <div className="md:w-1/2 pr-4 pl-4">
                    <div className="lg:pl-10 mt-6 md:mt-0">
                      <div className="flex flex-col gap-4">
                        {/* content */}
                        <a href="#!" className="block text-green-600">
                          {productDetail.category_name}
                        </a>
                        {/* heading */}
                        <h1>{productDetail.name}</h1>
                        <div className="flex flex-col gap-2">
                          <div className="flex items-center">
                            {/* rating */}
                            {/* rating */}
                            <small className="text-yellow-500 inline-flex items-center">
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="icon icon-tabler icon-tabler-star-filled"
                                width={14}
                                height={14}
                                viewBox="0 0 24 24"
                                strokeWidth={2}
                                stroke="currentColor"
                                fill="none"
                                strokeLinecap="round"
                                strokeLinejoin="round">
                                <path
                                  stroke="none"
                                  d="M0 0h24v24H0z"
                                  fill="none"
                                />
                                <path
                                  d="M8.243 7.34l-6.38 .925l-.113 .023a1 1 0 0 0 -.44 1.684l4.622 4.499l-1.09 6.355l-.013 .11a1 1 0 0 0 1.464 .944l5.706 -3l5.693 3l.1 .046a1 1 0 0 0 1.352 -1.1l-1.091 -6.355l4.624 -4.5l.078 -.085a1 1 0 0 0 -.633 -1.62l-6.38 -.926l-2.852 -5.78a1 1 0 0 0 -1.794 0l-2.853 5.78z"
                                  strokeWidth={0}
                                  fill="currentColor"
                                />
                              </svg>
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="icon icon-tabler icon-tabler-star-filled"
                                width={14}
                                height={14}
                                viewBox="0 0 24 24"
                                strokeWidth={2}
                                stroke="currentColor"
                                fill="none"
                                strokeLinecap="round"
                                strokeLinejoin="round">
                                <path
                                  stroke="none"
                                  d="M0 0h24v24H0z"
                                  fill="none"
                                />
                                <path
                                  d="M8.243 7.34l-6.38 .925l-.113 .023a1 1 0 0 0 -.44 1.684l4.622 4.499l-1.09 6.355l-.013 .11a1 1 0 0 0 1.464 .944l5.706 -3l5.693 3l.1 .046a1 1 0 0 0 1.352 -1.1l-1.091 -6.355l4.624 -4.5l.078 -.085a1 1 0 0 0 -.633 -1.62l-6.38 -.926l-2.852 -5.78a1 1 0 0 0 -1.794 0l-2.853 5.78z"
                                  strokeWidth={0}
                                  fill="currentColor"
                                />
                              </svg>
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="icon icon-tabler icon-tabler-star-filled"
                                width={14}
                                height={14}
                                viewBox="0 0 24 24"
                                strokeWidth={2}
                                stroke="currentColor"
                                fill="none"
                                strokeLinecap="round"
                                strokeLinejoin="round">
                                <path
                                  stroke="none"
                                  d="M0 0h24v24H0z"
                                  fill="none"
                                />
                                <path
                                  d="M8.243 7.34l-6.38 .925l-.113 .023a1 1 0 0 0 -.44 1.684l4.622 4.499l-1.09 6.355l-.013 .11a1 1 0 0 0 1.464 .944l5.706 -3l5.693 3l.1 .046a1 1 0 0 0 1.352 -1.1l-1.091 -6.355l4.624 -4.5l.078 -.085a1 1 0 0 0 -.633 -1.62l-6.38 -.926l-2.852 -5.78a1 1 0 0 0 -1.794 0l-2.853 5.78z"
                                  strokeWidth={0}
                                  fill="currentColor"
                                />
                              </svg>
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="icon icon-tabler icon-tabler-star-filled"
                                width={14}
                                height={14}
                                viewBox="0 0 24 24"
                                strokeWidth={2}
                                stroke="currentColor"
                                fill="none"
                                strokeLinecap="round"
                                strokeLinejoin="round">
                                <path
                                  stroke="none"
                                  d="M0 0h24v24H0z"
                                  fill="none"
                                />
                                <path
                                  d="M8.243 7.34l-6.38 .925l-.113 .023a1 1 0 0 0 -.44 1.684l4.622 4.499l-1.09 6.355l-.013 .11a1 1 0 0 0 1.464 .944l5.706 -3l5.693 3l.1 .046a1 1 0 0 0 1.352 -1.1l-1.091 -6.355l4.624 -4.5l.078 -.085a1 1 0 0 0 -.633 -1.62l-6.38 -.926l-2.852 -5.78a1 1 0 0 0 -1.794 0l-2.853 5.78z"
                                  strokeWidth={0}
                                  fill="currentColor"
                                />
                              </svg>
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="icon icon-tabler icon-tabler-star-filled"
                                width={14}
                                height={14}
                                viewBox="0 0 24 24"
                                strokeWidth={2}
                                stroke="currentColor"
                                fill="none"
                                strokeLinecap="round"
                                strokeLinejoin="round">
                                <path
                                  stroke="none"
                                  d="M0 0h24v24H0z"
                                  fill="none"
                                />
                                <path
                                  d="M8.243 7.34l-6.38 .925l-.113 .023a1 1 0 0 0 -.44 1.684l4.622 4.499l-1.09 6.355l-.013 .11a1 1 0 0 0 1.464 .944l5.706 -3l5.693 3l.1 .046a1 1 0 0 0 1.352 -1.1l-1.091 -6.355l4.624 -4.5l.078 -.085a1 1 0 0 0 -.633 -1.62l-6.38 -.926l-2.852 -5.78a1 1 0 0 0 -1.794 0l-2.853 5.78z"
                                  strokeWidth={0}
                                  fill="currentColor"
                                />
                              </svg>
                            </small>
                            <a href="#" className="text-green-600">
                              (30 reviews)
                            </a>
                          </div>
                          <div className="text-md">
                            <span className="text-gray-900 font-semibold">
                              ${productDetail.discount}
                            </span>
                            <span className="line-through text-gray-500">
                              ${productDetail.price}
                            </span>
                            <span>
                              <small className="text-red-600">26% Off</small>
                            </span>
                          </div>
                        </div>
                        {/* hr */}
                        <div className="flex flex-col gap-6">
                          <hr />
                          <div>
                            <button
                              type="button"
                              className="btn inline-flex items-center gap-x-2 bg-white text-gray-800 border-gray-300 border disabled:opacity-50 disabled:pointer-events-none hover:text-white hover:bg-gray-700 hover:border-gray-700 active:bg-gray-700 active:border-gray-700 focus:outline-none focus:ring-4 focus:ring-gray-300">
                              250g
                            </button>
                            {/* btn */}
                            <button
                              type="button"
                              className="btn inline-flex items-center gap-x-2 bg-white text-gray-800 border-gray-300 border disabled:opacity-50 disabled:pointer-events-none hover:text-white hover:bg-gray-700 hover:border-gray-700 active:bg-gray-700 active:border-gray-700 focus:outline-none focus:ring-4 focus:ring-gray-300">
                              500g
                            </button>
                            {/* btn */}
                            <button
                              type="button"
                              className="btn inline-flex items-center gap-x-2 bg-white text-gray-800 border-gray-300 border disabled:opacity-50 disabled:pointer-events-none hover:text-white hover:bg-gray-700 hover:border-gray-700 active:bg-gray-700 active:border-gray-700 focus:outline-none focus:ring-4 focus:ring-gray-300">
                              1kg
                            </button>
                          </div>
                          <div>
                            {/* input */}
                            <div className="w-1/3 md:w-1/4 lg:w-1/5">
                              {/* input */}
                              <div className="input-group input-spinner rounded-lg flex justify-between items-center">
                                <input
                                  type="button"
                                  defaultValue="-"
                                  className="button-minus w-8 py-1 border-r cursor-pointer border-gray-300"
                                  data-field="quantity"
                                />
                                <input
                                  type="number"
                                  step={1}
                                  max={10}
                                  defaultValue={1}
                                  name="quantity"
                                  className="quantity-field w-9 px-2 text-center h-7 border-0 bg-transparent"
                                />
                                <input
                                  type="button"
                                  defaultValue="+"
                                  className="button-plus w-8 py-1 border-l cursor-pointer border-gray-300"
                                  data-field="quantity"
                                />
                              </div>
                            </div>
                          </div>
                          <div className="flex flex-wrap justify-start gap-2 items-center">
                            <div className="lg:w-1/3 md:w-2/5 w-full grid">
                              {/* button */}
                              {/* btn */}
                              <button
                                type="button"
                                className="btn bg-green-600 text-white border-green-600 disabled:opacity-50 disabled:pointer-events-none hover:text-white hover:bg-green-700 hover:border-green-700 active:bg-green-700 active:border-green-700 focus:outline-none focus:ring-4 focus:ring-green-300 justify-center">
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  className="icon icon-tabler icon-tabler-plus mr-2"
                                  width={12}
                                  height={12}
                                  viewBox="0 0 24 24"
                                  strokeWidth={3}
                                  stroke="currentColor"
                                  fill="none"
                                  strokeLinecap="round"
                                  strokeLinejoin="round">
                                  <path
                                    stroke="none"
                                    d="M0 0h24v24H0z"
                                    fill="none"
                                  />
                                  <path d="M12 5l0 14" />
                                  <path d="M5 12l14 0" />
                                </svg>
                                Add to cart
                              </button>
                            </div>
                            <div className="md:w-1/3 w-full">
                              {/* btn */}
                              <a
                                href="#"
                                className="mr-1 btn inline-flex items-center gap-x-2 px-0 h-10 w-10 justify-center bg-white text-gray-800 border-gray-300 border disabled:opacity-50 disabled:pointer-events-none hover:text-white hover:bg-gray-700 hover:border-gray-700 active:bg-gray-700 active:border-gray-700 focus:outline-none focus:ring-4 focus:ring-gray-300">
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  className="icon icon-tabler icon-tabler-arrows-exchange"
                                  width={20}
                                  height={20}
                                  viewBox="0 0 24 24"
                                  strokeWidth={2}
                                  stroke="currentColor"
                                  fill="none"
                                  strokeLinecap="round"
                                  strokeLinejoin="round">
                                  <path
                                    stroke="none"
                                    d="M0 0h24v24H0z"
                                    fill="none"
                                  />
                                  <path d="M7 10h14l-4 -4" />
                                  <path d="M17 14h-14l4 4" />
                                </svg>
                              </a>
                              <a
                                href="#"
                                className="btn inline-flex items-center gap-x-2 px-0 h-10 w-10 justify-center bg-white text-gray-800 border-gray-300 border disabled:opacity-50 disabled:pointer-events-none hover:text-white hover:bg-gray-700 hover:border-gray-700 active:bg-gray-700 active:border-gray-700 focus:outline-none focus:ring-4 focus:ring-gray-300">
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  className="icon icon-tabler icon-tabler-heart"
                                  width={20}
                                  height={20}
                                  viewBox="0 0 24 24"
                                  strokeWidth={2}
                                  stroke="currentColor"
                                  fill="none"
                                  strokeLinecap="round"
                                  strokeLinejoin="round">
                                  <path
                                    stroke="none"
                                    d="M0 0h24v24H0z"
                                    fill="none"
                                  />
                                  <path d="M19.5 12.572l-7.5 7.428l-7.5 -7.428a5 5 0 1 1 7.5 -6.566a5 5 0 1 1 7.5 6.572" />
                                </svg>
                              </a>
                            </div>
                          </div>
                          {/* hr */}
                          <hr />
                        </div>
                        <div>
                          {/* table */}
                          <table className="text-left w-full">
                            <tbody>
                              <tr>
                                <td className="px-6 py-3">Product Code:</td>
                                <td className="px-6 py-3">
                                  {productDetail.id}
                                </td>
                              </tr>
                              <tr>
                                <td className="px-6 py-3">Availability:</td>
                                <td className="px-6 py-3">In Stock</td>
                              </tr>
                              <tr>
                                <td className="px-6 py-3">Type:</td>
                                <td className="px-6 py-3">
                                  {productDetail.category_name}
                                </td>
                              </tr>
                              <tr>
                                <td className="px-6 py-3">Shipping:</td>
                                <td className="px-6 py-3">
                                  <small>
                                    01 day shipping.
                                    <span className="text-gray-700">
                                      ( Free pickup today)
                                    </span>
                                  </small>
                                </td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                        <div>
                          {/* dropdown */}
                          <div className="relative">
                            <a
                              className="dropdown-toggle btn inline-flex items-center gap-x-2 bg-white text-gray-800 border-gray-300 border disabled:opacity-50 disabled:pointer-events-none hover:text-white hover:bg-gray-700 hover:border-gray-700 active:bg-gray-700 active:border-gray-700 focus:outline-none focus:ring-4 focus:ring-gray-300"
                              href="#"
                              role="button"
                              data-bs-toggle="dropdown"
                              aria-expanded="false">
                              Share
                            </a>
                            <ul className="dropdown-menu">
                              <li>
                                <a className="dropdown-item" href="#">
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="icon icon-tabler icon-tabler-brand-facebook inline-block"
                                    width={18}
                                    height={18}
                                    viewBox="0 0 24 24"
                                    strokeWidth={2}
                                    stroke="currentColor"
                                    fill="none"
                                    strokeLinecap="round"
                                    strokeLinejoin="round">
                                    <path
                                      stroke="none"
                                      d="M0 0h24v24H0z"
                                      fill="none"
                                    />
                                    <path d="M7 10v4h3v7h4v-7h3l1 -4h-4v-2a1 1 0 0 1 1 -1h3v-4h-3a5 5 0 0 0 -5 5v2h-3" />
                                  </svg>
                                  Facebook
                                </a>
                              </li>
                              <li>
                                <a className="dropdown-item" href="#">
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="icon icon-tabler icon-tabler-brand-x"
                                    width={18}
                                    height={18}
                                    viewBox="0 0 24 24"
                                    strokeWidth={2}
                                    stroke="currentColor"
                                    fill="none"
                                    strokeLinecap="round"
                                    strokeLinejoin="round">
                                    <path
                                      stroke="none"
                                      d="M0 0h24v24H0z"
                                      fill="none"
                                    />
                                    <path d="M4 4l11.733 16h4.267l-11.733 -16z" />
                                    <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" />
                                  </svg>
                                  Twitter
                                </a>
                              </li>
                              <li>
                                <a className="dropdown-item" href="#">
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="icon icon-tabler icon-tabler-brand-instagram"
                                    width={18}
                                    height={18}
                                    viewBox="0 0 24 24"
                                    strokeWidth={2}
                                    stroke="currentColor"
                                    fill="none"
                                    strokeLinecap="round"
                                    strokeLinejoin="round">
                                    <path
                                      stroke="none"
                                      d="M0 0h24v24H0z"
                                      fill="none"
                                    />
                                    <path d="M4 4m0 4a4 4 0 0 1 4 -4h8a4 4 0 0 1 4 4v8a4 4 0 0 1 -4 4h-8a4 4 0 0 1 -4 -4z" />
                                    <path d="M12 12m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0" />
                                    <path d="M16.5 7.5l0 .01" />
                                  </svg>
                                  Instagram
                                </a>
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div>no contenet</div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
