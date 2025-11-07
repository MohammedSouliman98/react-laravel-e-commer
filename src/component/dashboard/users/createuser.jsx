import UserForm from "./userForm";
import { create } from "../../api/api";

function creatUser() {
  return (
    <>
      <UserForm type={create} />
    </>
  );
}

export default creatUser;
