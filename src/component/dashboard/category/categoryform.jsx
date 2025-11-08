import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosClient from "../../api/axios";
import { category } from "../../api/api";

function categoryForm(props) {
  const [categoryname, setcategoryname] = useState();
  const [error, seterror] = useState();
  const id = window.location.pathname.split("/").slice(-1);
  const nav = useNavigate();

  if (props.type == "update") {
    useEffect(() => {
      axiosClient.get(`/${category}/${id}`).then((res) => {
        setcategoryname(res.data.name);
      });
    }, []);
  }

  function submit(e) {
    e.preventDefault();
    try {
      if (props.type == "update") {
        axiosClient
          .patch(`/${category}/${id}`, {
            name: categoryname,
          })
          .then((res) => {
            console.log(res.data);
            nav("/dashboard/categorys");
          })
          .catch((err) => {
            seterror(err.response.data.errors);
          });
      } else {
        axiosClient
          .post(`/${category}`, {
            name: categoryname,
          })
          .then((res) => {
            console.log(res.data);
            nav("/dashboard/categorys");
          })
          .catch((err) => {
            seterror(err.response.data.errors);
          });
      }
    } catch {}
  }
  return (
    <div className=" w-full content-center">
      <form onSubmit={submit} className="flex relative flex-col w-full   p-5">
        <h1 className="font-bold text-md text-blue-500 capitalize ">
          {props.type} category
        </h1>

        <label className="font-medium  mb-2 text-xl" htmlFor="username">
          category name
        </label>
        <input
          type="text"
          className="font-medium  w-full text-lg border rounded-xl  border-gray-500/50 outline-0 p-2 ml-2 focus:shadow-lg transition-all duration-300  "
          name="username"
          placeholder="user name"
          id="username"
          value={categoryname}
          onChange={(e) => setcategoryname(e.target.value)}
        />

        <button className="w-fit mt-2 px-5 py-2 bg-blue-500 border border-blue-500 text-white rounded capitalize  hover:bg-white hover:text-black transition-all duration-300 ">
          {props.type}
        </button>
      </form>
    </div>
  );
}

export default categoryForm;
