import axios from "axios";
import { useContext, useEffect, useState } from "react";
import Cookies from "universal-cookie";
import { User } from "./context/context";
import { useNavigate } from "react-router-dom";

function form(props) {
  let [username, setusername] = useState();
  let [email, setemail] = useState();
  let [password, setpassword] = useState([]);
  let [passwordconfirm, setpasswordconfirm] = useState([]);
  let [accept, setaccept] = useState();
  const [error, seterror] = useState();
  const cookie = new Cookies();
  const token = useContext(User);
  const id = window.location.pathname.split("/").slice(-1);
  const nav = useNavigate();
  useEffect(() => {
    axios
      .get(`http://localhost:8000/api/users/${id}`, {
        headers: {
          Accept: "application/json",
          Authorization: `Bearer ${cookie.get("auth")}`,
        },
      })
      .then((res) => {
        setusername(res.data.data.name);
        setemail(res.data.data.email);
      });
  }, []);

  function submit(e) {
    e.preventDefault();
    let flag = false;
    setaccept(true);
    if (
      username === "" ||
      !email ||
      password.length < 3 ||
      passwordconfirm !== password
    ) {
      flag = false;
    } else {
      flag = true;
    }

    if (flag) {
      try {
        return axios
          .post("http://localhost:8000/api/register", {
            name: username,
            email: email,
            password: password,
            password_confirmation: passwordconfirm,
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

  function update(e) {
    e.preventDefault();
    let flag = false;
    setaccept(true);
    if (
      username === "" ||
      !email ||
      password.length < 3 ||
      passwordconfirm !== password
    ) {
      flag = false;
    } else {
      flag = true;
    }

    if (flag) {
      try {
        return axios
          .put(
            `http://localhost:8000/api/users/${id}`,
            {
              name: username,
              email: email,
              password: password,
              password_confirmation: passwordconfirm,
            },
            {
              headers: {
                Accept: "application/json",
                Authorization: `Bearer ${cookie.get("auth")}`,
              },
            }
          )
          .then((res) => {
            cookie.set("auth", res.data.token);
            token.setauth(res.data);
          });
      } catch (err) {
        error = err;
      }
    }
  }

  return (
    <>
      <div className=" h-screen w-screen  md:w-[60%] lg:w-[40%]  mx-auto content-center">
        <form
          onSubmit={props.type == "submit" ? submit : update}
          className="flex flex-col p-5 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300">
          <h1 className="font-bold text-2xl text-blue-500 capitalize mx-auto">
            singup page
          </h1>
          <div className="flex p-3 ">
            <label className="font-bold text-2xl w-[30%]" htmlFor="username">
              user name
            </label>
            <input
              type="text"
              className="font-medium w-[70%] text-lg border rounded-xl  border-gray-500/50 outline-0 p-2 ml-2 focus:shadow-lg transition-all duration-300  "
              name="username"
              id="username"
              value={username}
              onChange={(e) => setusername(e.target.value)}
            />
          </div>
          {!username && accept ? (
            <p className="text-red-500">user name is requier</p>
          ) : (
            ""
          )}
          <div className="flex p-3">
            <label className="font-bold text-2xl w-[30%]" htmlFor="email">
              email
            </label>
            <input
              type="email"
              className="font-medium w-[70%] text-lg border rounded-xl  border-gray-500/50 outline-0 p-2 ml-2 focus:shadow-lg transition-all duration-300  "
              name="email"
              id="email"
              value={email}
              onChange={(e) => setemail(e.target.value)}
            />
          </div>
          {!email && accept ? (
            <p className="text-red-500">user email is requier</p>
          ) : (
            ""
          )}
          <div className="flex p-3">
            <label className="font-bold text-2xl w-[30%]" htmlFor="password">
              password
            </label>
            <input
              type="password"
              className="font-medium w-[70%] text-lg border rounded-xl  border-gray-500/50 outline-0 p-2 ml-2 focus:shadow-lg transition-all duration-300  "
              name="password"
              id="password"
              value={password}
              onChange={(e) => setpassword(e.target.value)}
            />
          </div>
          <div className="flex p-3">
            <label
              className="font-bold text-2xl w-[30%]"
              htmlFor="password comfirmation">
              comfirme
            </label>
            <input
              type="password"
              className="font-medium w-[70%] text-lg border rounded-xl  border-gray-500/50 outline-0 p-2 ml-2 focus:shadow-lg transition-all duration-300  "
              name="password_comfirmation"
              id="password comfirmation"
              onChange={(e) => setpasswordconfirm(e.target.value)}
            />
          </div>
          <button className="mx-auto px-5 py-2 bg-blue-500 border border-blue-500 text-white rounded capitalize  hover:bg-white hover:text-black transition-all duration-300 ">
            {props.button}
          </button>
        </form>
      </div>
    </>
  );
}

export default form;
