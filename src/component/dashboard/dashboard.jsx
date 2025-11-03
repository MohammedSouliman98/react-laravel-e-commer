import { Navigate, NavLink, Outlet } from "react-router-dom";

function Dashboard() {
  return (
    <>
      <div className="h-screen">
        <div className="flex py-5 h-screen">
          <div className="user w-[20%] px-5 font-bold text-xl border-r border-gray-500 ">
            <ul>
              <NavLink to={"users"} className="py-3 cursor-pointer">
                user
              </NavLink>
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
