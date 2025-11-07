import { create } from "../../api/api";
import Productform from "./productform";

function createproduts() {
  return (
    <>
      <Productform type={create} />
    </>
  );
}

export default createproduts;
