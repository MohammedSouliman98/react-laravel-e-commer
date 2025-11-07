import { useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router-dom";
import Cookies from "universal-cookie";
import { baseurl, users } from "../api/api";
import axiosClient from "../api/axios";
import Error from "../errors/404";
export default function requierAuth({ allowedrole }) {
  const [user, setuser] = useState([]);
  const cookie = new Cookies();
  const roles = cookie.get("roles");
  useEffect(() => {
    async function getuser() {
      try {
        return await axiosClient
          .get(`${baseurl}/${users}/${cookie.get("user").id}`)
          .then((res) => {
            setuser(res.data);
          });
      } catch (error) {}
    }
    getuser();
  }, []);
  // console.log(allowedrole.includes(roles));

  return cookie.get("auth") && user !== "" ? (
    allowedrole.includes(roles) ? (
      <Outlet />
    ) : (
      <Error />
    )
  ) : (
    <Navigate to={"/login"} />
  );
}
