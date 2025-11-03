import axios from "axios";
import { useContext, useEffect, useState } from "react";
import { User } from "../context/context";
import Cookies from "universal-cookie";
import { Link, Navigate } from "react-router-dom";

function Dashboard() {
  const [users, setusers] = useState([]);
  const token = useContext(User);
  const cookie = new Cookies();
  const [runuseeffect, setrunuseeffect] = useState(0);
  useEffect(() => {
    axios
      .get("http://localhost:8000/api/users", {
        headers: {
          Accept: "application/json",
          Authorization: `Bearer ${cookie.get("auth")}`,
        },
      })
      .then((res) => {
        setusers(res.data);
      });
  }, [runuseeffect]);

  function edituser(id) {
    try {
      response = axios
        .get(`http://localhost:8000/api/users/${id}`, {
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${cookie.get("auth")}`,
          },
        })
        .then((res) => console.log(res.data));
    } catch (error) {}
  }
  function deleteuser(id) {
    try {
      axios
        .delete(`http://localhost:8000/api/users/${id}`, {
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${cookie.get("auth")}`,
          },
        })
        .then((res) => setrunuseeffect((prev) => prev + 1));
    } catch (error) {}
  }
  const showusers = users.map((user, index) => (
    <tr className="table-row" key={index}>
      <td className="border py-2 border-gray-400">{index + 1}</td>
      <td className="border py-2 border-gray-400">{user.name}</td>
      <td className="border py-2 border-gray-400">{user.email}</td>
      <td className=" border py-2 border-gray-400  w-fit">
        <div className="">
          <button
            onClick={() => deleteuser(user.id)}
            className="mx-auto px-5 py-2 bg-blue-500 border border-blue-500 text-white rounded capitalize  hover:bg-white hover:text-black transition-all duration-300 ">
            delete
          </button>
          <Link
            to={`${user.id}`}
            onClick={() => edituser(user.id)}
            className="mx-auto px-5 py-2 bg-blue-500 border border-blue-500 text-white rounded capitalize  hover:bg-white hover:text-black transition-all duration-300 ">
            edit
          </Link>
        </div>
      </td>
    </tr>
  ));

  return (
    <>
      <table className=" table-auto border-collapse text-center w-full">
        <thead className="">
          <tr className="">
            <th className="border border-gray-400">id</th>
            <th className="border border-gray-400">username</th>
            <th className="border border-gray-400">email</th>
            <th className="border border-gray-400">button</th>
          </tr>
        </thead>
        <tbody>{showusers}</tbody>
      </table>
    </>
  );
}

export default Dashboard;
