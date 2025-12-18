import Footer from "../Main Website/Footer";
import Porducts from "../Main Website/Porducts";
import Navbar from "../Main Website/Navbar";
import Discount from "../Main Website/Discount";
import Categories from "../Main Website/Categories";
import Herosection from "../Main Website/Herosection";
import Products from "../Main Website/Porducts";
import Test from "../../porductdetails";
export default function Home() {
  return (
    <>
      <Navbar />
      <Herosection />
      <Categories type={"category"} />
      <Discount />
      <Products type={"product"} />
      <Footer />
    </>
  );
}
