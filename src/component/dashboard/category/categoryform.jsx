import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosClient from "../../api/axios";
import { category } from "../../api/api";

function categoryForm(props) {
  const [categoryform, setcategoryform] = useState({
    name: "",
    images: [],
  });
  const [error, seterror] = useState();
  const id = window.location.pathname.split("/").slice(-1);
  const nav = useNavigate();

  if (props.type == "update") {
    useEffect(() => {
      axiosClient.get(`/${category}/${id}`).then((res) => {
        setcategoryform(res.data.data);
      });
    }, []);
  }

  function handlecategoryform(e) {
    setcategoryform({ ...categoryform, images: e.target.files[0] });
  }

  const showinmagesformserver = categoryform.images?.map((img, key) => (
    <div className="flex my-4" key={key}>
      <img src={img.url} className="w-50 " />
      <div className="w-full flex flex-col justify-evenly">
        <div>
          <span className="font-bold px-5 my-3">{img.name}</span>
          <div className="font-medium px-5">
            Size :
            <span>
              {Math.floor(img.size / 1024) <= 1024
                ? Math.floor(img.size / 1024) + "KB"
                : Math.floor(img.size / 1024 / 1024) + "MB"}
            </span>
          </div>
        </div>
        <div class="px-2 w-full bg-neutral-quaternary rounded-full h-2 relative">
          <div
            class={`progessbar bg-brand bg-blue-500 h-2 rounded-full relative after:content-['${img.size}'] after:absolute after:right-0 after:top-[-25px] `}
            style={{ width: "30%" }}></div>
        </div>
      </div>
    </div>
  ));
  console.log(categoryform);

  function submit(e) {
    e.preventDefault();
    const data = new FormData();
    data.append("name", categoryform.name);
    data.append("images", categoryform.images);
    console.log(data);
    try {
      if (props.type == "update") {
        axiosClient
          .patch(`/${category}/${id}`, data)
          .then((res) => {
            console.log(res.data);
            nav("/dashboard/categorys");
          })
          .catch((err) => {
            seterror(err.response.data.errors);
          });
      } else {
        axiosClient
          .post(`/${category}`, data)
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
          name="name"
          placeholder="user name"
          id="username"
          value={categoryform.name}
          onChange={(e) =>
            setcategoryform({
              ...categoryform,
              [e.target.name]: e.target.value,
            })
          }
        />
        <label className="font-medium  mb-2 text-xl" htmlFor="images">
          {showinmagesformserver.length == 0
            ? "upload images"
            : "image category"}
        </label>
        <input
          type="file"
          className="font-medium  w-full text-lg border rounded-xl  border-gray-500/50 outline-0 p-2 ml-2 focus:shadow-lg transition-all duration-300  "
          name="images"
          placeholder="images"
          id="images"
          onChange={handlecategoryform}
        />
        {showinmagesformserver}

        <button className="w-fit mt-2 px-5 py-2 bg-blue-500 border border-blue-500 text-white rounded capitalize  hover:bg-white hover:text-black transition-all duration-300 ">
          {props.type}
        </button>
      </form>
    </div>
  );
}

export default categoryForm;
