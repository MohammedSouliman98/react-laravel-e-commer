import { useState } from "react";
import axios from "axios";
import Cookies from "universal-cookie";
import { useContext } from "react";
import { User } from "../context/context";
import { useNavigate } from "react-router-dom";

function signup() {
  const [username, setusername] = useState();
  const [email, setemail] = useState();
  const [password, setpassword] = useState([]);
  const [password_comfirmation, setpassword_comfirmation] = useState([]);
  const [accept, setaccept] = useState();
  const [error, seterror] = useState();
  const cookie = new Cookies();
  const token = useContext(User);
  const nav = useNavigate();
  function submit(e) {
    e.preventDefault();
    let flag = false;
    setaccept(true);

    if (!email || password.length < 3) {
      flag = false;
    } else {
      flag = true;
    }

    if (flag) {
      try {
        return axios
          .post("http://localhost:8000/api/login", {
            email: email,
            password: password,
          })
          .then((res) => {
            cookie.set("auth", res.data.token);
            token.setauth(res.data);
            nav("/dashboard");
          });
      } catch (err) {
        error = err;
      }
    }
  }

  return (
    <>
      <div className="flex justify-between items-center absolute top-0 right-0  left-0">
        <div className=" w-screen pt-20 h-screen  md:w-[50%] lg:w-[50%]   content-center">
          <form
            onSubmit={submit}
            className="flex relative flex-col w-full min-md:w-[70%] mx-auto p-5 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300">
            <h1 className="font-bold text-md text-blue-500 capitalize ">
              Register
            </h1>
            <h1 className="text-center font-bold text-2xl mb-10">Welcome.</h1>
            <label className="font-medium mb-2 text-xl" htmlFor="username">
              user name
            </label>
            <input
              type="text"
              className="font-medium  text-lg border rounded-xl  border-gray-500/50 outline-0 p-2 ml-2 focus:shadow-lg transition-all duration-300  "
              name="username"
              placeholder="user name"
              id="username"
              value={username}
              onChange={(e) => setusername(e.target.value)}
            />
            {!username && accept ? (
              <p className="text-red-500">user name is requier</p>
            ) : (
              ""
            )}
            <label className="font-medium mb-2 text-xl " htmlFor="email">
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
            <label className="font-medium mb-2 text-xl" htmlFor="password">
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
            <label className="font-medium mb-2 text-xl " htmlFor="password">
              password confirmation
            </label>
            <input
              type="password"
              placeholder="psssword confirmation"
              className="font-medium  text-lg border rounded-xl  border-gray-500/50 outline-0 p-2 ml-2 focus:shadow-lg transition-all duration-300  "
              name="password_comfirmation"
              id="password_comfirmation"
              onChange={(e) => setpassword(e.target.value)}
            />
            <button className=" mt-2 px-5 py-2 bg-blue-500 border border-blue-500 text-white rounded capitalize  hover:bg-white hover:text-black transition-all duration-300 ">
              submit
            </button>
          </form>
        </div>
        <div className="max-md:hidden h-screen w-screen   bg-blue-500 md:w-[50%] lg:w-[50%]   content-center">
          {/* <img src="image.jpg" className="flex" alt="" /> */}
          <div className="">fsdfsd</div>
        </div>
      </div>
    </>
  );
}

export default signup;
