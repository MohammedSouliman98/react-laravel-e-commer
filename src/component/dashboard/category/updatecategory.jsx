import CategoryForm from "./categoryform";
import { update } from "../../api/api";

function updatecategory() {
  return (
    <>
      <CategoryForm type={update} />
    </>
  );
}

export default updatecategory;
