import axios from "axios";
import { useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router-dom";
import Cookies from "universal-cookie";
export default function requierAuth() {
  const [users, setusers] = useState([]);
  const cookie = new Cookies();

  useEffect(() => {
    async function getusers() {
      try {
        await axios
          .get("http://localhost:8000/api/users", {
            headers: {
              Accept: "application/json",
              Authorization: `Bearer ${cookie.get("auth")}`,
            },
          })
          .then((res) => {
            setusers(res.data);
          });
      } catch (error) {}
    }
    getusers();
  }, []);

  return cookie.get("auth") && users ? <Outlet /> : <Navigate to={"/login"} />;
}
