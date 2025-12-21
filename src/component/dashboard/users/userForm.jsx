import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosClient from "../../api/axios";
import { update, users } from "../../api/api";

function userForm(props) {
  const [username, setusername] = useState();
  const [email, setemail] = useState();
  const [password, setpassword] = useState();
  const [password_confirmation, setpassword_confirmation] = useState();
  const [role, setrole] = useState();
  const [accept, setaccept] = useState();
  const [error, seterror] = useState({});
  const id = window.location.pathname.split("/").slice(-1);
  const nav = useNavigate();

  if (props.type == "update") {
    useEffect(() => {
      axiosClient.get(`/${users}/${id}`).then((res) => {
        setusername(res.data.data.name);
        setemail(res.data.data.email);
        setrole(res.data.data.roles[0].name);
        // console.log();
      });
    }, []);
  }

  function submit(e) {
    e.preventDefault();
    setaccept(true);

    try {
      if (props.type == "update") {
        axiosClient
          .patch(`/${users}/${id}`, {
            name: username,
            email: email,
            password: password,
            password_confirmation: password_confirmation,
            role: role,
          })
          .then((res) => {
            console.log(res.data);
            nav("/dashboard/users");
          })
          .catch((err) => {
            seterror(err.response.data.errors);
          });
      } else {
        axiosClient
          .post(`/${users}`, {
            name: username,
            email: email,
            password: password,
            password_confirmation: password_confirmation,
            role: role,
          })
          .then((res) => {
            console.log(res.data);
            nav("/dashboard/users");
          })
          .catch((err) => {
            seterror(err.response.data.errors);
          });
      }
    } catch {}
  }
  return (
    <>
      <div className="    max-md:w-[50%]    content-center">
        <form
          onSubmit={submit}
          className="flex relative flex-col w-full min-md:w-[70%]  p-5">
          <h1 className="font-bold text-md text-blue-500 capitalize ">
            {props.type} user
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
          {error.name && accept && (
            <h1 className=" text-red-500 font-medium text-lg">{error.name}</h1>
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
            value={email}
            onChange={(e) => setemail(e.target.value)}
          />
          {error.email && accept && (
            <h1 className=" text-red-500 font-medium text-lg">{error.email}</h1>
          )}
          <label className="font-medium mb-2 text-xl " htmlFor="password">
            password
          </label>
          <input
            type="password"
            className="font-medium  text-lg border rounded-xl  border-gray-500/50 outline-0 p-2 ml-2 focus:shadow-lg transition-all duration-300  "
            name="password"
            placeholder="password"
            id="password"
            value={password}
            onChange={(e) => setpassword(e.target.value)}
          />
          {error.password && accept && (
            <h1 className=" text-red-500 font-medium text-lg">
              {error.password}
            </h1>
          )}
          <label className="font-medium mb-2 text-xl " htmlFor="password">
            password_confirmation
          </label>
          <input
            type="password_confirmation"
            className="font-medium  text-lg border rounded-xl  border-gray-500/50 outline-0 p-2 ml-2 focus:shadow-lg transition-all duration-300  "
            name="password_confirmation"
            placeholder="password_confirmation"
            id="password_confirmation"
            value={password_confirmation}
            onChange={(e) => setpassword_confirmation(e.target.value)}
          />
          <label className="font-medium mb-2 text-xl " htmlFor="email">
            Role
          </label>
          <select
            className=" w-fit font-medium  text-lg border rounded-xl  border-gray-500/50 outline-0 p-2 ml-2 focus:shadow-lg "
            name="role"
            value={role}
            onChange={(e) => setrole(e.target.value)}
            id="role">
            <option disabled selected>
              User Role
            </option>
            <option value="admin">admin</option>
            <option value="writer">writer</option>
            <option value="user">user</option>
          </select>
          <button className=" mt-2 px-5 py-2 bg-blue-500 border border-blue-500 text-white rounded capitalize  hover:bg-white hover:text-black transition-all duration-300 ">
            {props.type}
          </button>
        </form>
      </div>
    </>
  );
}

export default userForm;
