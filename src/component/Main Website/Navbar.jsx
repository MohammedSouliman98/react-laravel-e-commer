import { Outlet, useNavigate } from "react-router-dom";
import Cookies from "universal-cookie";
function Navbar() {
  const nav = useNavigate();

  const cookie = new Cookies();

  const idforlogedin = cookie.get("user")?.id ?? "";

  function showinfo(id = idforlogedin) {
    idforlogedin ? nav(`info/${id}`) : nav("/login");
  }
  function togglemenu() {
    const navmenu = document.querySelector(".navbar");
    navmenu.classList.toggle("hidden");
    navmenu.style.height = "auto";
  }

  return (
    <>
      <div>
        <div className="pt-5">
          <div className="container">
            <div className="flex flex-wrap w-full items-center justify-between">
              <div className="lg:w-1/6 md:w-1/2 w-2/5">
                <a className="navbar-brand" href="#">
                  <img
                    src="src/assets/images/logo/freshcart-logo.svg"
                    alt="TailwindCSS eCommerce HTML Template"
                  />
                </a>
              </div>
              <div className="lg:w-2/5 hidden lg:block">
                <form action="#">
                  <div className="relative">
                    <label
                      htmlFor="searchProducts"
                      className="invisible hidden">
                      Search
                    </label>
                    <input
                      className="border border-gray-300 text-gray-900 rounded-lg focus:ring-green-600 focus:ring-0 focus:border-green-600 block p-2 px-3 disabled:opacity-50 disabled:pointer-events-none w-full text-base"
                      type="search"
                      placeholder="Search for products"
                      id="searchProducts"
                    />
                    <button
                      className="absolute right-0 top-3 p-3"
                      type="button">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="icon icon-tabler icon-tabler-search"
                        width={16}
                        height={16}
                        viewBox="0 0 24 24"
                        strokeWidth={2}
                        stroke="currentColor"
                        fill="none"
                        strokeLinecap="round"
                        strokeLinejoin="round">
                        <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                        <path d="M10 10m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0" />
                        <path d="M21 21l-6 -6" />
                      </svg>
                    </button>
                  </div>
                </form>
              </div>
              <div className="lg:w-1/5 hidden lg:block">
                {/* Button trigger modal */}
                <button
                  type="button"
                  className="btn inline-flex items-center gap-x-2 bg-transparent text-gray-600 border-gray-300 disabled:opacity-50 disabled:pointer-events-none rounded-2xl px-2 hover:text-white hover:bg-gray-700 hover:border-gray-700 active:bg-gray-700 active:border-gray-700 focus:outline-none focus:ring-4 focus:ring-gray-300"
                  data-bs-toggle="modal"
                  data-bs-target="#locationModal">
                  <span className="flex items-center gap-1">
                    <span>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="icon icon-tabler icon-tabler-map-pin"
                        width={16}
                        height={16}
                        viewBox="0 0 24 24"
                        strokeWidth={2}
                        stroke="currentColor"
                        fill="none"
                        strokeLinecap="round"
                        strokeLinejoin="round">
                        <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                        <path d="M9 11a3 3 0 1 0 6 0a3 3 0 0 0 -6 0" />
                        <path d="M17.657 16.657l-4.243 4.243a2 2 0 0 1 -2.827 0l-4.244 -4.243a8 8 0 1 1 11.314 0z" />
                      </svg>
                    </span>
                    <span>Location</span>
                  </span>
                </button>
              </div>
              <div className="lg:w-1/5 text-end md:w-1/2 w-3/5">
                <div className="flex gap-7 items-center justify-end">
                  <div>
                    <a href="#!" className="relative">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="icon icon-tabler icon-tabler-heart"
                        width={24}
                        height={24}
                        viewBox="0 0 24 24"
                        strokeWidth={2}
                        stroke="currentColor"
                        fill="none"
                        strokeLinecap="round"
                        strokeLinejoin="round">
                        <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                        <path d="M19.5 12.572l-7.5 7.428l-7.5 -7.428a5 5 0 1 1 7.5 -6.566a5 5 0 1 1 7.5 6.572" />
                      </svg>
                      <span className="absolute top-0 -mt-1 left-full rounded-full size-5 -ml-2 bg-green-600 text-white text-center  font-semibold text-sm">
                        5 <span className="invisible">unread messages</span>
                      </span>
                    </a>
                  </div>
                  <div>
                    <a
                      onClick={() => showinfo()}
                      className="text-gray-600"
                      data-bs-toggle="modal"
                      data-bs-target="#userModal">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="icon icon-tabler icon-tabler-user"
                        width={22}
                        height={22}
                        viewBox="0 0 24 24"
                        strokeWidth={2}
                        stroke="currentColor"
                        fill="none"
                        strokeLinecap="round"
                        strokeLinejoin="round">
                        <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                        <path d="M8 7a4 4 0 1 0 8 0a4 4 0 0 0 -8 0" />
                        <path d="M6 21v-2a4 4 0 0 1 4 -4h4a4 4 0 0 1 4 4v2" />
                      </svg>
                    </a>
                  </div>
                  <div>
                    <button
                      type="button"
                      className="text-gray-600 relative"
                      data-bs-toggle="offcanvas"
                      data-bs-target="#offcanvasRight"
                      role="button"
                      aria-controls="offcanvasRight">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="icon icon-tabler icon-tabler-shopping-bag"
                        width={24}
                        height={24}
                        viewBox="0 0 24 24"
                        strokeWidth={2}
                        stroke="currentColor"
                        fill="none"
                        strokeLinecap="round"
                        strokeLinejoin="round">
                        <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                        <path d="M6.331 8h11.339a2 2 0 0 1 1.977 2.304l-1.255 8.152a3 3 0 0 1 -2.966 2.544h-6.852a3 3 0 0 1 -2.965 -2.544l-1.255 -8.152a2 2 0 0 1 1.977 -2.304z" />
                        <path d="M9 11v-5a3 3 0 0 1 6 0v5" />
                      </svg>
                      <span
                        id="cartCount"
                        className="absolute top-0 -mt-1 left-full rounded-full h-5 w-5 -ml-3 bg-green-600 text-white text-center font-semibold text-sm">
                        0 <span className="invisible">unread messages</span>
                      </span>
                    </button>
                  </div>
                  <div className="lg:hidden leading-none">
                    {/* Button */}
                    <button
                      className="collapsed"
                      type="button"
                      data-bs-toggle="offcanvas"
                      data-bs-target="#navbar-default"
                      aria-controls="navbar-default"
                      aria-label="Toggle navigation">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="icon icon-tabler icon-tabler-menu-2 text-gray-800"
                        onClick={togglemenu}
                        width={24}
                        height={24}
                        viewBox="0 0 24 24"
                        strokeWidth="1.5"
                        stroke="currentColor"
                        fill="none"
                        strokeLinecap="round"
                        strokeLinejoin="round">
                        <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                        <path d="M4 6l16 0" />
                        <path d="M4 12l16 0" />
                        <path d="M4 18l16 0" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <nav
          className="navbar hidden relative navbar-expand-lg lg:flex lg:flex-wrap items-center content-between text-black navbar-default"
          aria-label="Offcanvas navbar large">
          <div className="container max-w-7xl mx-auto w-full xl:px-4 lg:px-0">
            <div
              className="offcanvas offcanvas-left lg:visible"
              tabIndex={-1}
              id="navbar-default">
              <div className="offcanvas-body lg:flex lg:items-center">
                <div className="block lg:hidden mb-4">
                  <form action="#">
                    <div className="relative">
                      <label htmlFor="searhNavbar" className="invisible hidden">
                        Search
                      </label>
                      <input
                        className="border border-gray-300 text-gray-900 rounded-lg  focus:ring-green-600 focus:ring-0 focus:border-green-600 block p-2 px-3 disabled:opacity-50 disabled:pointer-events-none w-full text-base"
                        type="search"
                        placeholder="Search for products"
                        id="searhNavbar"
                      />
                      <button
                        className="absolute right-0 top-3 p-3"
                        type="button">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="icon icon-tabler icon-tabler-search"
                          width={16}
                          height={16}
                          viewBox="0 0 24 24"
                          strokeWidth={2}
                          stroke="currentColor"
                          fill="none"
                          strokeLinecap="round"
                          strokeLinejoin="round">
                          <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                          <path d="M10 10m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0" />
                          <path d="M21 21l-6 -6" />
                        </svg>
                      </button>
                    </div>
                  </form>
                </div>
                <div className="block lg:hidden mb-4">
                  <a
                    className="btn inline-flex   items-center  gap-x-2  bg-green-600 text-white border-green-600 disabled:opacity-50 disabled:pointer-events-none hover:text-white hover:bg-green-700 hover:border-green-700 active:bg-green-700 active:border-green-700 focus:outline-none  focus:ring-4 focus:ring-green-300 justify-center"
                    data-bs-toggle="collapse"
                    href="#collapseExample"
                    role="button"
                    aria-expanded="false"
                    aria-controls="collapseExample">
                    <span className="mr-2">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="icon icon-tabler icon-tabler-layout-grid"
                        width={16}
                        height={16}
                        viewBox="0 0 24 24"
                        strokeWidth={2}
                        stroke="currentColor"
                        fill="none"
                        strokeLinecap="round"
                        strokeLinejoin="round">
                        <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                        <path d="M4 4m0 1a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1z" />
                        <path d="M14 4m0 1a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1z" />
                        <path d="M4 14m0 1a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1z" />
                        <path d="M14 14m0 1a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1z" />
                      </svg>
                    </span>
                    All Departments
                  </a>
                  <div className="collapse mt-2" id="collapseExample">
                    <div className="card card-body">
                      <ul className="list-unstyled">
                        <li>
                          <a className="dropdown-item" href="#!">
                            Dairy, Bread &amp; Eggs
                          </a>
                        </li>
                        <li>
                          <a className="dropdown-item" href="#!">
                            Snacks &amp; Munchies
                          </a>
                        </li>
                        <li>
                          <a className="dropdown-item" href="#!">
                            Fruits &amp; Vegetables
                          </a>
                        </li>
                        <li>
                          <a className="dropdown-item" href="#!">
                            Cold Drinks &amp; Juices
                          </a>
                        </li>
                        <li>
                          <a className="dropdown-item" href="#!">
                            Breakfast &amp; Instant Food
                          </a>
                        </li>
                        <li>
                          <a className="dropdown-item" href="#!">
                            Bakery &amp; Biscuits
                          </a>
                        </li>
                        <li>
                          <a className="dropdown-item" href="#!">
                            Chicken, Meat &amp; Fish
                          </a>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
                <div className="dropdown hidden lg:block">
                  <button
                    className="mr-4 btn inline-flex items-center gap-x-2 bg-green-600 text-white border-green-600 disabled:opacity-50 disabled:pointer-events-none hover:text-white hover:bg-green-700 hover:border-green-700 active:bg-green-700 active:border-green-700 focus:outline-none focus:ring-4 focus:ring-green-300"
                    type="button"
                    id="dropdownMenuButton1"
                    data-bs-toggle="dropdown"
                    aria-expanded="false">
                    <span>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="icon icon-tabler icon-tabler-layout-grid"
                        width={16}
                        height={16}
                        viewBox="0 0 24 24"
                        strokeWidth={2}
                        stroke="currentColor"
                        fill="none"
                        strokeLinecap="round"
                        strokeLinejoin="round">
                        <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                        <path d="M4 4m0 1a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1z" />
                        <path d="M14 4m0 1a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1z" />
                        <path d="M4 14m0 1a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1z" />
                        <path d="M14 14m0 1a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1z" />
                      </svg>
                    </span>
                    All Departments
                  </button>
                  <ul className="dropdown-menu">
                    <li>
                      <a className="dropdown-item" href="#!">
                        Dairy, Bread &amp; Eggs
                      </a>
                    </li>
                    <li>
                      <a className="dropdown-item" href="#!">
                        Snacks &amp; Munchies
                      </a>
                    </li>
                    <li>
                      <a className="dropdown-item" href="#!">
                        Fruits &amp; Vegetables
                      </a>
                    </li>
                    <li>
                      <a className="dropdown-item" href="#!">
                        Cold Drinks &amp; Juices
                      </a>
                    </li>
                    <li>
                      <a className="dropdown-item" href="#!">
                        Breakfast &amp; Instant Food
                      </a>
                    </li>
                    <li>
                      <a className="dropdown-item" href="#!">
                        Bakery &amp; Biscuits
                      </a>
                    </li>
                    <li>
                      <a className="dropdown-item" href="#!">
                        Chicken, Meat &amp; Fish
                      </a>
                    </li>
                  </ul>
                </div>
                <div>
                  <ul className="navbar-nav lg:flex gap-3 lg:items-center">
                    <li className="nav-item dropdown w-full lg:w-auto">
                      <a className="nav-link " href="#" role="button">
                        Home
                      </a>
                    </li>
                    <li className="nav-item dropdown w-full lg:w-auto">
                      <a
                        className="nav-link dropdown-toggle"
                        href="#"
                        role="button"
                        data-bs-toggle="dropdown"
                        aria-expanded="false">
                        Dropdown Menu
                      </a>
                      <ul className="dropdown-menu">
                        <li>
                          <a className="dropdown-item" href="#!">
                            Dropdown Link
                          </a>
                        </li>
                        <li>
                          <a className="dropdown-item" href="#!">
                            Dropdown Link
                          </a>
                        </li>
                        <li>
                          <a className="dropdown-item" href="#!">
                            Dropdown Link
                          </a>
                        </li>
                        <li>
                          <a className="dropdown-item" href="#!">
                            Dropdown Link
                          </a>
                        </li>
                      </ul>
                    </li>
                    <li className="nav-item dropdown w-full lg:w-auto dropdown-fullwidth">
                      <a className="nav-link " href="#!">
                        Mega menu
                      </a>
                    </li>
                    {cookie.get("roles") === "admin" && (
                      <li className="nav-item">
                        <a className="nav-link" href="/dashboard">
                          Dashboard
                        </a>
                      </li>
                    )}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </nav>
      </div>
    </>
  );
}

export default Navbar;
