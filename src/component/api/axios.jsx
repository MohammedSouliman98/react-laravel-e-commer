import axios from "axios";
import { baseurl } from "./api";
import Cookies from "universal-cookie";

const cookie = new Cookies();

const axiosClient = axios.create({
  baseURL: baseurl,
  headers: {
    Authorization: `Bearer ${cookie.get("auth")}`,
  },
});

export default axiosClient;
