import axiosClient from "../api/axios";
import { Link, useNavigate } from "react-router-dom";
import Cookies from "universal-cookie";
import { logout } from "../api/api";

function header() {
  const nav = useNavigate();
  const cookie = new Cookies();

  function opensidbar() {
    const sidbar = document.getElementById("sidbar");
    sidbar.classList.toggle("open");
  }

  function opendropdown() {
    const dropdown = document.getElementById("menu");
    dropdown.classList.toggle("hidden");
  }
  async function handlelogout() {
    try {
      await axiosClient
        .post(`/${logout}`)
        .then(
          cookie.remove("auth"),
          cookie.remove("user"),
          cookie.remove("roles")
        )
        .then((window.location.pathname = "/login"));
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <>
      <div className="relative z-2 bg-white">
        <div className="h-20 w-full  shadow-xl px-10 content-center font-bold text-2xl flex justify-between items-center">
          <div className="flex items-center gap-3">
            <h1 className="text-2xl">E-commer </h1>
            {cookie.get("auth") && (
              <>
                <Link to={"/dashboard"} className="text-lg">
                  Dashboard
                </Link>
                <Link to={"/home"} className="text-lg">
                  Home
                </Link>
              </>
            )}
          </div>
          <div className="flex gap-3">
            {cookie.get("auth") ? (
              <>
                <div class="relative inline-flex">
                  <span
                    onClick={opendropdown}
                    class="inline-flex divide-x divide-gray-300 overflow-hidden rounded border border-gray-300 bg-white shadow-sm">
                    <button
                      type="button"
                      class="px-3 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 hover:text-gray-900 focus:relative">
                      {cookie.get("user").name}
                    </button>
                    <button
                      type="button"
                      class="px-3 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 hover:text-gray-900 focus:relative"
                      aria-label="Menu">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke-width="1.5"
                        stroke="currentColor"
                        class="size-4">
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          d="m19.5 8.25-7.5 7.5-7.5-7.5"></path>
                      </svg>
                    </button>
                  </span>
                  <div
                    role="menu"
                    id="menu"
                    class="hidden absolute end-0 top-12 z-auto w-50 overflow-hidden rounded border border-gray-300 bg-white shadow-sm">
                    <button
                      type="button"
                      onClick={handlelogout}
                      class="block w-full px-3 py-2 text-sm font-medium text-red-700 transition-colors hover:bg-red-50 ltr:text-left rtl:text-right">
                      Logout
                    </button>
                  </div>
                </div>
                <button onClick={opensidbar}>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke-width="1.5"
                    stroke="currentColor"
                    className="size-6 cursor-pointer">
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M3.75 6.75h16.5M3.75 12h16.5M12 17.25h8.25"
                    />
                  </svg>
                </button>
              </>
            ) : (
              <div className="flex gap-4">
                <Link
                  to={"/register"}
                  className=" px-3 py-2 bg-blue-500 border border-blue-500 text-white rounded capitalize  hover:bg-white hover:text-black transition-all duration-300 ">
                  register
                </Link>
                <Link
                  to={"/login"}
                  className=" px-3 py-2 bg-blue-500 border border-blue-500 text-white rounded capitalize  hover:bg-white hover:text-black transition-all duration-300 ">
                  login
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default header;
