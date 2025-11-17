function Herosection() {
  return (
    <>
      <section className="mt-8">
        <div className="container">
          <div
            className="swiper-container swiper"
            id="swiper-1"
            data-pagination-type
            data-speed={400}
            data-space-between={100}
            data-pagination="true"
            data-navigation="false"
            data-autoplay="true"
            data-autoplay-delay={3000}
            data-effect="fade"
            data-breakpoints='{"480": {"slidesPerView": 1}, "768": {"slidesPerView": 1}, "1024": {"slidesPerView": 1}}'>
            <div className="swiper-wrapper    pb-8">
              <div
                className="swiper-slide"
                style={{
                  background: "url(src/assets/images/slider/slide-1.jpg)",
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
              </div>
              <div
                className="swiper-slide"
                style={{
                  background: "url(src/assets/images/slider/slider-2.jpg)",
                  background: "no-repeat",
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
                      Free Shipping to First-Time Customers Only, After
                      promotions and discounts are applied.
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
              </div>
              {/* Add more slides as needed */}
            </div>
            {/* Add Pagination */}
            <div className="swiper-pagination !bottom-14" />
            {/* Add Navigation */}
            <div className="swiper-navigation">
              <div className="swiper-button-next" />
              <div className="swiper-button-prev" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Herosection;
