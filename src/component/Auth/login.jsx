import { useState } from "react";
import Cookies from "universal-cookie";
import axiosClient from "../api/axios";
import { Login } from "../api/api";
import Header from "../userhome/header";
import image from "./image.jpg";

function login() {
  const [email, setemail] = useState();
  const [password, setpassword] = useState([]);
  const [accept, setaccept] = useState();
  const [error, seterror] = useState();
  const cookie = new Cookies();

  console.log(image);

  function submit(e) {
    e.preventDefault();
    setaccept(true);
    try {
      axiosClient
        .post(`/${Login}`, {
          email: email,
          password: password,
        })
        .then((res) => {
          cookie.remove("auth");
          cookie.set("auth", res.data.token);
          cookie.set("user", {
            name: res.data.data.name,
            id: res.data.data.id,
          });
          cookie.set("roles", res.data.data.roles[0].name);
          window.location.pathname =
            res.data.data.roles[0].name === "admin" ? "/dashboard" : "/home";
        });
    } catch (err) {
      error = err;
    }
  }

  return (
    <>
      <Header />
      <div className="flex justify-between items-center absolute top-0 right-0 bottom-0 left-0">
        <div className=" h-screen w-screen pt-20 md:w-[50%] lg:w-[50%]  content-center">
          <form
            onSubmit={submit}
            className="flex flex-col w-full min-md:w-[70%] mx-auto p-5 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300">
            <h1 className="font-bold text-md text-blue-500 capitalize ">
              login
            </h1>
            <h1 className="text-center font-bold text-2xl mb-10">Welcome.</h1>
            <label className="font-medium mb-2 text-xl w-[30%]" htmlFor="email">
              email
            </label>
            <input
              type="email"
              className="font-medium  text-lg border rounded-xl  border-gray-500/50 outline-0 p-2 ml-2 focus:shadow-lg transition-all duration-300  "
              name="email"
              placeholder="Email"
              id="email"
              onChange={(e) => setemail(e.target.value)}
            />
            {!email && accept ? (
              <p className="text-red-500">user email is requier</p>
            ) : (
              ""
            )}
            <label
              className="font-medium mb-2 text-xl w-[30%]"
              htmlFor="password">
              password
            </label>
            <input
              type="password"
              placeholder="psssword"
              className="font-medium  text-lg border rounded-xl  border-gray-500/50 outline-0 p-2 ml-2 focus:shadow-lg transition-all duration-300  "
              name="password"
              id="password"
              onChange={(e) => setpassword(e.target.value)}
            />

            {password.length < 3 && accept && (
              <p className="text-red-500">password must be more than 3</p>
            )}
            <button className=" mt-2 px-5 py-2 bg-blue-500 border border-blue-500 text-white rounded capitalize  hover:bg-white hover:text-black transition-all duration-300 ">
              submit
            </button>
          </form>
        </div>
        <div className="max-md:hidden h-screen w-screen   bg-blue-500 md:w-[50%] lg:w-[50%]   content-center">
          <img src={image} className="flex w-full h-full object-cover" alt="" />
        </div>
      </div>
    </>
  );
}

export default login;
