import CategoryForm from "./categoryform";
import { create } from "../../api/api";

function createcategory() {
  return (
    <>
      <CategoryForm type={create} />
    </>
  );
}

export default createcategory;
