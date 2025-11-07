import { update } from "../../api/api";
import Productform from "./productform";

function updateproducts() {
  return (
    <>
      <Productform type={update} />
    </>
  );
}

export default updateproducts;
