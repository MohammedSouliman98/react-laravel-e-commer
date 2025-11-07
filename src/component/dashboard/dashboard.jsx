import { Navigate, NavLink, Outlet } from "react-router-dom";
import "./sidbar.css";
import Header from "../userhome/header";
import { links } from "./sidbarLinks";
function Dashboard() {
  return (
    <>
      <Header />

      <div className="h-screen">
        <div className="flex py-5 h-screen">
          <div
            id="sidbar"
            className="sidbar w-[20%]   px-5 font-bold text-xl border-r border-gray-500  transition-all duration-300">
            <ul className=" ">
              {links.map((element, key) => (
                <NavLink
                  key={key}
                  to={element.path}
                  className="p-2 mb-2 flex gap-3  items-center cursor-pointer hover:bg-blue-500 hover:text-white rounded-xl">
                  {element.icon}
                  {element.html}
                </NavLink>
              ))}
            </ul>
          </div>
          <div className="content w-full h-auto px-3">
            <Outlet />
          </div>
        </div>
      </div>
    </>
  );
}

export default Dashboard;
