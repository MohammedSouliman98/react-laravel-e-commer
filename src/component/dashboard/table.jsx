import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axiosClient from "../api/axios";
import Cookies from "universal-cookie";

function table(props) {
  const [data, setdata] = useState([]);
  const [images, setimages] = useState([]);
  const [runuseeffect, setrunuseeffect] = useState(0);
  const [currentuser, setcurrentuser] = useState(false);
  const [loading, setloading] = useState(false);
  const cookie = new Cookies();
  useEffect(() => {
    setloading(true);
    axiosClient.get(`/${props.type}`).then((res) => {
      setloading(false);
      setdata(res.data.data);
    });
  }, [runuseeffect]);
  // function edituser(id) {
  //   try {
  //     response = axiosClient
  //       .get(`/${props.type}/${id}`)
  //       .then((res) => console.log(res.data));
  //   } catch (error) {}
  // }

  function checkcurrentuser(id) {
    if (props.type !== "users") {
      return true;
    } else {
      return cookie.get("user").id !== id ? true : false;
    }
  }

  function deletedata(id) {
    try {
      axiosClient
        .delete(`/${props.type}/${id}`)
        .then(() => setrunuseeffect((prev) => prev + 1));
    } catch (error) {
      console.log(error);
    }
  }
  const showheaders = props.headers.map((header, key) => (
    <th
      key={key}
      className="px-6 py-3 border-b-2 text-center border-gray-300  leading-4 text-blue-500 tracking-wider">
      {header.name}
    </th>
  ));
  const shwodata = data.map((data, index) => (
    <tr className="table-row" key={index}>
      <td className="px-6 py-4 whitespace-no-wrap border-b text-center border-gray-500">
        <div className="flex justify-center items-center">
          <div className="text-sm leading-5  text-gray-800">#{index + 1}</div>
        </div>
      </td>
      {props.headers.map((header, key) => {
        if (header.key !== "id") {
          return (
            <>
              <td
                key={key}
                className="px-6 text-center py-4 whitespace-no-wrap border-b border-gray-500">
                <div className="text-sm leading-5 text-blue-900">
                  {header.key !== "roles" ? (
                    header.key == "images" ? (
                      <div
                        className={
                          props.type === "product"
                            ? "grid grid-cols-2 gap-1"
                            : ""
                        }>
                        {data[header.key].map((img) => (
                          <>
                            <img className="inline w-30" src={img.url} />
                          </>
                        ))}
                      </div>
                    ) : header.key == "name" ? (
                      checkcurrentuser(data["id"]) ? (
                        data[header.key]
                      ) : (
                        data[header.key] + "-(you)"
                      )
                    ) : (
                      data[header.key]
                    )
                  ) : (
                    data[header.key].map((role) => (
                      <span className="relative inline-block px-3 py-1 font-semibold text-green-900 leading-tight">
                        <span
                          aria-hidden
                          className={`absolute inset-0 ${
                            role.name == "admin"
                              ? "bg-green-200"
                              : role.name == "manager"
                              ? "bg-yellow-200"
                              : "bg-blue-200"
                          } opacity-50 rounded-full`}
                        />
                        <span className="relative text-xs">{role.name}</span>
                      </span>
                    ))
                  )}
                </div>
              </td>
            </>
          );
        }
      })}
      {checkcurrentuser(data["id"]) && (
        <td className="px-6 py-4 whitespace-no-wrap text-right border-b border-gray-500 text-sm leading-5">
          <div className="flex justify-center ">
            <button
              onClick={() => deletedata(data.id)}
              className="  cursor-pointer  hover:bg-red-500 text-red-500 hover:text-white   rounded p-1    transition-all duration-300 ">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="currentColor"
                class="size-6 ">
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0"
                />
              </svg>
            </button>
            <Link
              to={`${data.id}`}
              className="  cursor-pointer  hover:bg-green-500 text-green-500 hover:text-white   rounded p-1    transition-all duration-300 ">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="currentColor"
                class="size-6">
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10"
                />
              </svg>
            </Link>
          </div>
        </td>
      )}
    </tr>
  ));

  return (
    <>
      <div className="w-full ">
        <div className="align-middle rounded-tl-lg rounded-tr-lg inline-block w-full py-4 overflow-hidden bg-white shadow-lg px-12">
          <div className="flex justify-between">
            <div className="inline-flex border rounded w-7/12 px-2 lg:px-6 h-12 bg-transparent">
              <div className="flex flex-wrap items-stretch w-full h-full mb-6 relative">
                <div className="flex">
                  <span className="flex items-center leading-normal bg-transparent rounded rounded-r-none border border-r-0 border-none lg:px-3 py-2 whitespace-no-wrap text-grey-dark text-sm">
                    <svg
                      width={18}
                      height={18}
                      className="w-4 lg:w-auto"
                      viewBox="0 0 18 18"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg">
                      <path
                        d="M8.11086 15.2217C12.0381 15.2217 15.2217 12.0381 15.2217 8.11086C15.2217 4.18364 12.0381 1 8.11086 1C4.18364 1 1 4.18364 1 8.11086C1 12.0381 4.18364 15.2217 8.11086 15.2217Z"
                        stroke="#455A64"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M16.9993 16.9993L13.1328 13.1328"
                        stroke="#455A64"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </div>
                <input
                  type="text"
                  className="flex-shrink flex-grow flex-auto leading-normal tracking-wide w-px flex-1 border border-none border-l-0 rounded rounded-l-none px-3 relative focus:outline-none text-xxs lg:text-xs lg:text-base text-gray-500 font-thin"
                  placeholder="Search"
                />
              </div>
            </div>
          </div>
        </div>
        <div className="align-middle inline-block min-w-full shadow overflow-hidden bg-white shadow-dashboard px-8 pt-3 rounded-bl-lg rounded-br-lg">
          <table className="min-w-full">
            <thead>
              <tr className="">
                {showheaders}
                <th className="px-6 py-3 border-b-2 text-center border-gray-300 leading-4 text-blue-500 tracking-wider">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="bg-white">
              {loading ? (
                <span className=" text-center  font-bold ">loading...</span>
              ) : (
                shwodata
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

export default table;
