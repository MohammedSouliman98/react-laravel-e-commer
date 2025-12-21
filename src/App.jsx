import Signup from "./component/Auth/signup";
import Login from "./component/Auth/login";
import Dashboard from "./component/dashboard/dashboard";
import Users from "./component/dashboard/users/users";
import RequierAuth from "./component/Auth/requierAuth";
import UpdateUser from "./component/dashboard/users/updateUser";
import Error from "./component/errors/404";
import CreatUser from "./component/dashboard/users/createuser";
import { Route, Routes } from "react-router-dom";
import Category from "./component/dashboard/category/category";
import Createcategory from "./component/dashboard/category/createcategroy";
import Updatecategory from "./component/dashboard/category/updatecategory";
import Products from "./component/dashboard/products/products";
import Createproduts from "./component/dashboard/products/createporducts";
import Updateproducts from "./component/dashboard/products/updateproduct";
import Home from "./component/userhome/Home";
import Productdetails from "./porductdetails";
import Showuserinfo from "./showuserinfo";
function App() {
  return (
    <>
      <Routes>
        <Route element={<RequierAuth allowedrole={["writer", "admin"]} />}>
          <Route path="/dashboard" element={<Dashboard />}>
            <Route element={<RequierAuth allowedrole={["admin"]} />}>
              <Route path="users" element={<Users />} />
              <Route path="users/create" element={<CreatUser />} />
              <Route path="users/:id" element={<UpdateUser />} />
            </Route>
            <Route element={<RequierAuth allowedrole={["admin", "writer"]} />}>
              <Route path="categorys" element={<Category />} />
              <Route path="categorys/create" element={<Createcategory />} />
              <Route path="categorys/:id" element={<Updatecategory />} />
            </Route>
            <Route element={<RequierAuth allowedrole={["admin", "writer"]} />}>
              <Route path="products" element={<Products />} />
              <Route path="products/create" element={<Createproduts />} />
              <Route path="products/:id" element={<Updateproducts />} />
            </Route>
          </Route>
        </Route>
        <Route path="/*" element={<Error />} />
        <Route path="/home" element={<Home />}>
          <Route path="product/:id" element={<Productdetails />} />
          <Route path="info/:id" element={<Showuserinfo isauth={true} />} />
          {/* <Route path="login" element={<Showuserinfo isauth={false} />} /> */}
          {/* <Route path="register" element={<Showuserinfo isauth={false} />} /> */}
        </Route>
        <Route path="/register" element={<Signup />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </>
  );
}

export default App;
