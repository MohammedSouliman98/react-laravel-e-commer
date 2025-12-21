import { useNavigate } from "react-router-dom";
import { useState } from "react";
import React, { useEffect } from "react";
import Cookies from "universal-cookie";
import axiosClient from "./component/api/axios";
import { logout } from "./component/api/api";
export default function Productdetails(props) {
  const nav = useNavigate();
  const [userinfo, setuserinfo] = useState({});
  let cookie = new Cookies();
  if (props.isauth) {
    useEffect(() => {
      axiosClient.get("userinfo").then((res) => {
        setuserinfo(res.data.data);
      });
    }, []);
  }

  function handelcolse() {
    document.getElementById("product_modal").classList.add("hidden");
    nav("/home");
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
      <div
        className="animate-fade-in  w-full overflow-auto modal fade bg-white/25 z-5 fixed top-0 right-0 left-0 bottom-0 content-center  "
        id="product_modal">
        <div className="w-[90%] h-auto mt-7 relative rounded-2xl  bg-white  mx-auto">
          <div className="modal-content">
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
            <div className="modal-body p-8">
              {props.isauth ? (
                <div className="userinfo capitalize  font-bold">
                  <div className="flex justify-between px-10">
                    <h1>user info</h1>
                    <button
                      type="button"
                      onClick={handlelogout}
                      class="block w-fit cursor-pointer px-3 py-2 text-sm font-medium text-red-700 transition-colors hover:bg-red-50 ltr:text-left rtl:text-right">
                      Logout
                    </button>
                  </div>
                  <div>
                    <span>user name : {userinfo.name}</span>
                  </div>
                  <div>
                    <span>user email : {userinfo.email}</span>
                  </div>
                  <div>
                    <span>user created_at : {userinfo.created_at}</span>
                  </div>
                </div>
              ) : (
                <div className="authform">lkjsldk</div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
