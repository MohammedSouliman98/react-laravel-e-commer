import UserForm from "./userForm";
import { update } from "../../api/api";
function updateUser() {
  return (
    <>
      <UserForm type={update} />
    </>
  );
}

export default updateUser;
