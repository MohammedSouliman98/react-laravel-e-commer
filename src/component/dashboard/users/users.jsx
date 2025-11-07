import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import axiosClient from "../../api/axios";
import Table from "../table";

import { users } from "../../api/api";
function Dashboard() {
  const headers = [
    {
      key: "id",
      name: "id",
    },
    {
      key: "name",
      name: "username",
    },
    {
      key: "email",
      name: "email",
    },
    {
      key: "roles",
      name: "roles",
    },
  ];

  return (
    <>
      <NavLink
        to={"create"}
        className="mt-2 px-5 mb-2 float-end py-2 bg-blue-500 border border-blue-500 text-white rounded capitalize  hover:bg-white hover:text-black transition-all duration-300 ">
        create user
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke-width="1.5"
          stroke="currentColor"
          class="size-6 inline">
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M18 7.5v3m0 0v3m0-3h3m-3 0h-3m-2.25-4.125a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0ZM3 19.235v-.11a6.375 6.375 0 0 1 12.75 0v.109A12.318 12.318 0 0 1 9.374 21c-2.331 0-4.512-.645-6.374-1.766Z"
          />
        </svg>
      </NavLink>
      <Table headers={headers} type={users} />
    </>
  );
}

export default Dashboard;
