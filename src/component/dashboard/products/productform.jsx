import { useEffect, useState } from "react";
import { data, useNavigate } from "react-router-dom";
import axiosClient from "../../api/axios";
import { category, product } from "../../api/api";
import img from "../../Auth/image.jpg";
import axios from "axios";

function productform(props) {
  const [categoryname, setcategoryname] = useState([]);
  const [images, setimages] = useState([]);
  const [form, setform] = useState({});
  const [openform, setopenform] = useState(false);
  const [selected, setselected] = useState(false);
  const [error, seterror] = useState([]);
  const id = window.location.pathname.split("/").slice(-1);
  const nav = useNavigate();
  useEffect(() => {
    axiosClient.get(`/${category}`).then((res) => {
      setcategoryname(res.data.data);
    });
  }, []);

  if (props.type == "update") {
    useEffect(() => {
      axiosClient.get(`/${product}/${id}`).then((res) => {
        setform(res.data.data);
      });
      form && setopenform(true);
    }, []);
    console.log(form);
  } else {
    if (selected) {
      setselected(false);
      axiosClient.post(`/${product}`, form).then((res) => {
        setform(res.data.data);
      });
    }
  }

  const showinmagesformserver = form.images?.map((img, key) => (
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

  const showimages = images.map((image) => (
    <div className="flex my-4">
      <img src={img} className="w-50 " />
      <div className="w-full flex flex-col justify-evenly">
        <div>
          <span className="font-bold px-5 my-3">{image.name}</span>
          <div className="font-medium px-5">
            Size :<span>{image.size}</span>
          </div>
        </div>
        <div class="px-2 w-full bg-neutral-quaternary rounded-full h-2 relative">
          <div
            class={`progessbar bg-brand bg-blue-500 h-2 rounded-full relative after:content-['${image.size}'] after:absolute after:right-0 after:top-[-25px] `}
            style={{ width: "30%" }}></div>
        </div>
      </div>
    </div>
  ));

  const setcategory = categoryname.map((category) => (
    <option value={category.id}>{category.name}</option>
  ));

  function handlechange(e) {
    const { name, value } = e.target;
    setform({ ...form, [name]: value });
    !openform && setopenform(true);
    e.target.name == "category" && setselected(true);
  }

  function handelimagechange(e) {
    setimages([...images, ...e.target.files]);
    const imagesforloop = [...e.target.files];
    const data = new FormData();
    data.append("product_id", form.id);
    for (let i = 0; i < imagesforloop.length; i++) {
      data.append("image", imagesforloop[i]);
      axiosClient.post("/image", data);
      data.delete("image");
    }
  }

  function submit(e) {
    e.preventDefault();

    try {
      axiosClient
        .put(`/${product}/${form.id}`, form)
        .then((res) => {
          console.log(res.data);
          nav("/dashboard/products");
        })
        .catch((err) => {
          seterror(err.response.data.errors);
          console.log(error);
        });
    } catch {}
  }

  return (
    <div className="    w-full content-center">
      <form onSubmit={submit} className="flex relative flex-col w-full   p-5">
        <h1 className="font-bold text-md text-blue-500 capitalize ">
          {props.type} category
        </h1>

        <label className="font-medium  mb-2 text-xl" htmlFor="name">
          Category
        </label>
        <select
          name="category"
          id="category"
          value={form.category_id}
          onChange={handlechange}
          className="font-medium  w-fit text-lg border rounded-xl  border-gray-500/50 outline-0 p-2 ml-2 focus:shadow-lg transition-all duration-300 ">
          <option value="" disabled={openform}>
            Select Category
          </option>
          {setcategory}
        </select>

        <label className="font-medium  mb-2 text-xl" htmlFor="name">
          product name
        </label>
        {error.name && form.name.length < 5 && (
          <p className="text-red-500">{error.name}</p>
        )}
        <input
          type="text"
          className="font-medium  w-full text-lg border rounded-xl  border-gray-500/50 outline-0 p-2 ml-2 focus:shadow-lg transition-all duration-300  "
          name="name"
          placeholder="name"
          id="name"
          disabled={!openform}
          value={form.name}
          onChange={handlechange}
        />
        <label className="font-medium  mb-2 text-xl" htmlFor="price">
          price
        </label>
        {error.price && !parseInt(form.price) && (
          <p className="text-red-500">{error.price}</p>
        )}
        <input
          type="number"
          className="font-medium  w-full text-lg border rounded-xl  border-gray-500/50 outline-0 p-2 ml-2 focus:shadow-lg transition-all duration-300  "
          name="price"
          placeholder="price"
          id="price"
          disabled={!openform}
          value={form.price}
          onChange={handlechange}
        />
        <label className="font-medium  mb-2 text-xl" htmlFor="discount">
          discount
        </label>
        {error.discount && !parseInt(form.discount) && (
          <p className="text-red-500">{error.discount}</p>
        )}
        <input
          type="number"
          className="font-medium  w-full text-lg border rounded-xl  border-gray-500/50 outline-0 p-2 ml-2 focus:shadow-lg transition-all duration-300  "
          name="discount"
          placeholder="discount"
          id="discount"
          disabled={!openform}
          value={form.discount}
          onChange={handlechange}
        />
        <label className="font-medium  mb-2 text-xl" htmlFor="images">
          upload images
        </label>
        <input
          type="file"
          className="font-medium  w-full text-lg border rounded-xl  border-gray-500/50 outline-0 p-2 ml-2 focus:shadow-lg transition-all duration-300  "
          name="images"
          disabled={!openform}
          placeholder="images"
          multiple
          id="images"
          onChange={handelimagechange}
        />
        <div className="w-full">
          {showimages}
          {showinmagesformserver}
        </div>
        <button
          disabled={!openform}
          className="w-fit mt-2 px-5 py-2 bg-blue-500 border border-blue-500 text-white rounded capitalize  hover:bg-white hover:text-black transition-all duration-300 ">
          {props.type}
        </button>
      </form>
    </div>
  );
}

export default productform;
