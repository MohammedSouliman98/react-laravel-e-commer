import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import Cookies from "universal-cookie";

function header() {
  const nav = useNavigate();
  const cookie = new Cookies();
  async function handlelogout() {
    try {
      await axios.post("http://localhost:8000/api/logout").then(() => {
        cookie.remove("auth");
        nav("/login");
      });
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <>
      <div className="relative z-2 bg-white">
        <div className="h-20 w-full  shadow-xl px-10 content-center font-bold text-2xl flex justify-between items-center">
          <div className="flex items-center gap-3">
            <h1 className="text-2xl">Hi You </h1>
            {cookie.get("auth") && (
              <Link to={"/dashboard"} className="text-lg">
                Dashboard
              </Link>
            )}
          </div>
          {cookie.get("auth") ? (
            <button
              onClick={handlelogout}
              className=" px-3 py-2 bg-blue-500 border border-blue-500 text-white rounded capitalize  hover:bg-white hover:text-black transition-all duration-300 ">
              logout
            </button>
          ) : (
            <div className="flex gap-4">
              <Link
                to={"/register"}
                className=" px-3 py-2 bg-blue-500 border border-blue-500 text-white rounded capitalize  hover:bg-white hover:text-black transition-all duration-300 ">
                register
              </Link>
              <Link
                to={"/login"}
                className=" px-3 py-2 bg-blue-500 border border-blue-500 text-white rounded capitalize  hover:bg-white hover:text-black transition-all duration-300 ">
                login
              </Link>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default header;
