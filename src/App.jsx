import Signup from "./component/Auth/signup";
import Login from "./component/Auth/login";
import Dashboard from "./component/dashboard/dashboard";
import Header from "./component/userhome/header";
import Users from "./component/dashboard/users";
import RequierAuth from "./component/Auth/requierAuth";
import Updateuser from "./component/dashboard/updateuser";
import { Route, Routes } from "react-router-dom";

function App() {
  return (
    <>
      <Header />

      <Routes>
        {/* <Route element={<RequierAuth />}> */}
        <Route path="/dashboard" element={<Dashboard />}>
          <Route path="users" element={<Users />} />
          <Route path="users/:id" element={<Updateuser />} />
        </Route>
        {/* </Route> */}
        <Route path="/register" element={<Signup />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </>
  );
}

export default App;
